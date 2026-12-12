import type { AuthChangeEvent, Session, SupabaseClient } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react';
import { AuthProvider } from '@/features/auth/providers/AuthProvider';
import { useAuth } from '@/features/auth/providers/AuthContext';
import { createAppQueryClient } from '@/providers/query-client';

function session(userId = '00000000-0000-4000-8000-000000000001'): Session {
  return { user: { id: userId } } as Session;
}

function createAuthClient(initialSession: Session | null, initialError: Error | null = null) {
  let listener: ((event: AuthChangeEvent, value: Session | null) => void) | undefined;
  const unsubscribe = vi.fn();
  const auth = {
    getSession: vi
      .fn()
      .mockResolvedValue({ data: { session: initialSession }, error: initialError }),
    onAuthStateChange: vi.fn(
      (callback: (event: AuthChangeEvent, value: Session | null) => void) => {
        listener = callback;
        return { data: { subscription: { unsubscribe } } };
      },
    ),
    signOut: vi.fn().mockResolvedValue({ error: null }),
  };
  return {
    client: { auth } as unknown as SupabaseClient,
    auth,
    emit: (event: AuthChangeEvent, value: Session | null) => listener?.(event, value),
    unsubscribe,
  };
}

function Probe() {
  const auth = useAuth();
  return (
    <div>
      <span>{auth.status}</span>
      <span>{auth.user?.id ?? 'no-user'}</span>
      <button type="button" onClick={() => void auth.signOut()}>
        logout
      </button>
    </div>
  );
}

function renderProvider(client: SupabaseClient | null, enabled = true) {
  const queryClient = createAppQueryClient();
  const view = render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider client={client} enabled={enabled}>
        <Probe />
      </AuthProvider>
    </QueryClientProvider>,
  );
  return { ...view, queryClient };
}

describe('AuthProvider', () => {
  it('exposes unavailable when configuration is absent', () => {
    renderProvider(null);
    expect(screen.getByText('unavailable')).toBeInTheDocument();
  });

  it('restores unauthenticated and authenticated sessions', async () => {
    const anonymous = createAuthClient(null);
    const first = renderProvider(anonymous.client);
    expect(screen.getByText('initializing')).toBeInTheDocument();
    await screen.findByText('unauthenticated');
    first.unmount();

    const authenticated = createAuthClient(session());
    renderProvider(authenticated.client);
    await screen.findByText('authenticated');
    expect(screen.getByText('00000000-0000-4000-8000-000000000001')).toBeInTheDocument();
  });

  it('treats restoration failure as an expired session', async () => {
    const fake = createAuthClient(null, new Error('invalid refresh token'));
    renderProvider(fake.client);
    await screen.findByText('expired');
  });

  it('observes sign-out events and cleans private query cache', async () => {
    const fake = createAuthClient(session());
    const { queryClient } = renderProvider(fake.client);
    await screen.findByText('authenticated');
    queryClient.setQueryData(['private'], { secret: true });

    act(() => fake.emit('SIGNED_OUT', null));
    await screen.findByText('unauthenticated');
    expect(queryClient.getQueryData(['private'])).toBeUndefined();
  });

  it('logs out through the SDK, clears cache and unsubscribes on unmount', async () => {
    const fake = createAuthClient(session());
    const { queryClient, unmount } = renderProvider(fake.client);
    await screen.findByText('authenticated');
    queryClient.setQueryData(['private'], 'value');

    screen.getByRole('button', { name: 'logout' }).click();
    await waitFor(() => expect(fake.auth.signOut).toHaveBeenCalledWith({ scope: 'local' }));
    expect(queryClient.getQueryData(['private'])).toBeUndefined();
    unmount();
    expect(fake.unsubscribe).toHaveBeenCalled();
  });
});
