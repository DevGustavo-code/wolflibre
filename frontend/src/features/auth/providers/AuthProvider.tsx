import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { featuresConfig } from '@/config/features.config';
import { supabase } from '@/integrations/supabase/client';
import type { AuthState } from '../types/auth.types';
import { AuthContext } from './AuthContext';

const emptySession = { session: null, user: null } as const;

export interface AuthProviderProps extends PropsWithChildren {
  client?: SupabaseClient | null;
  enabled?: boolean;
}

export function AuthProvider({
  children,
  client = supabase,
  enabled = featuresConfig.authentication,
}: AuthProviderProps) {
  const queryClient = useQueryClient();
  const previousUserId = useRef<string | null>(null);
  const [state, setState] = useState<AuthState>(() =>
    client && enabled
      ? { status: 'initializing', ...emptySession, error: null }
      : { status: 'unavailable', ...emptySession, error: null },
  );

  const applySession = useCallback(
    (session: Session | null) => {
      const userId = session?.user.id ?? null;
      if (previousUserId.current && previousUserId.current !== userId) queryClient.clear();
      previousUserId.current = userId;
      setState({
        status: session ? 'authenticated' : 'unauthenticated',
        session,
        user: session?.user ?? null,
        error: null,
      });
    },
    [queryClient],
  );

  useEffect(() => {
    if (!client || !enabled) {
      return;
    }

    let active = true;
    const { data } = client.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === 'SIGNED_OUT') queryClient.clear();
      applySession(session);
    });

    void client.auth.getSession().then(({ data: sessionData, error }) => {
      if (!active) return;
      if (error) {
        queryClient.clear();
        setState({
          status: 'expired',
          ...emptySession,
          error: 'A sessão não pôde ser restaurada.',
        });
        return;
      }
      applySession(sessionData.session);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [applySession, client, enabled, queryClient]);

  const signOut = useCallback(async () => {
    if (!client) return;
    const { error } = await client.auth.signOut({ scope: 'local' });
    queryClient.clear();
    previousUserId.current = null;
    setState({ status: 'unauthenticated', ...emptySession, error: error?.message ?? null });
    if (error) throw error;
  }, [client, queryClient]);

  const value = useMemo(() => ({ ...state, signOut }), [signOut, state]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
