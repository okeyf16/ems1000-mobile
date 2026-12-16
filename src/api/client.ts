/**
 * Small HTTP client for the EMS-1000 API.
 * - Every request times out after 10 s (contract v0.3), so a hung API can't look live.
 * - The Entra access token is added as a Bearer header (wired up in P2).
 * Not used by the screens yet: they read sample data until P2.
 */

export const REQUEST_TIMEOUT_MS = 10_000;

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number | null,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type TokenGetter = () => Promise<string | null>;
let getToken: TokenGetter = async () => null;

/** Called once by the sign-in code (P2) so every request carries the user's token. */
export function setTokenGetter(fn: TokenGetter) {
  getToken = fn;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) {
    throw new ApiError('EXPO_PUBLIC_API_URL is not set (see .env.example)', null);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const token = await getToken();
    const response = await fetch(`${API_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init.headers,
      },
    });

    const text = await response.text();
    const body: unknown = text ? JSON.parse(text) : null;

    if (!response.ok) {
      const detail =
        body && typeof body === 'object' && 'detail' in body ? String(body.detail) : response.statusText;
      throw new ApiError(detail, response.status, body);
    }
    return body as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted) {
      throw new ApiError("Can't reach server (timed out after 10 s)", null);
    }
    throw new ApiError("Can't reach server", null);
  } finally {
    clearTimeout(timer);
  }
}
