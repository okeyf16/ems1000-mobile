/**
 * Who is signed in. PILOT SKELETON: sign-in is a placeholder that keeps the session in memory only.
 * P2 replaces signIn() with Microsoft Entra sign-in and stores tokens via token-store.ts.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { clearTokens } from './token-store';

export interface Session {
  name: string;
  email: string;
}

interface SessionContextValue {
  session: Session | null;
  signIn: () => void;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      signIn: () => setSession({ name: 'Pilot tester', email: 'placeholder@octurion.net' }),
      signOut: async () => {
        await clearTokens();
        setSession(null);
      },
    }),
    [session],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>');
  return ctx;
}
