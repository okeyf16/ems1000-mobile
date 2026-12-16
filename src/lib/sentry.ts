/**
 * Crash and slow-response reporting (Sentry).
 * - Only switched on when EXPO_PUBLIC_SENTRY_DSN is set (.env locally, EAS environment variable for builds).
 *   Without it the app works normally and reports nothing.
 * - Privacy (NDPR): no IP addresses, cookies or user details are sent (sendDefaultPii: false), and no
 *   screen recordings (session replay is not enabled).
 * - Pilot: every request's timing is recorded (tracesSampleRate 1.0). Lower it before MVP.
 */
import * as Sentry from '@sentry/react-native';

const DSN = process.env.EXPO_PUBLIC_SENTRY_DSN;

export const sentryEnabled = Boolean(DSN);

export function initSentry() {
  if (!DSN) return;
  Sentry.init({
    dsn: DSN,
    environment: __DEV__ ? 'development' : 'pilot',
    sendDefaultPii: false,
    tracesSampleRate: 1.0,
  });
}

/** Settings → Diagnostics: proves reports reach Sentry (pilot exit checklist). */
export function sendTestError() {
  Sentry.captureException(new Error(`EMS-1000 test error from Settings (${new Date().toISOString()})`));
}

export { Sentry };
