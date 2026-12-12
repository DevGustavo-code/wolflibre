import type { SupabaseClient } from '@supabase/supabase-js';
import { exchangeOAuthCode, startGoogleOAuth } from '@/features/auth/services/auth.service';
import { consumeReturnPath, sanitizeReturnPath } from '@/features/auth/services/redirect.service';

function clientWithAuth(auth: Record<string, unknown>): SupabaseClient {
  return { auth } as unknown as SupabaseClient;
}

describe('OAuth service', () => {
  beforeEach(() => sessionStorage.clear());

  it('starts Google OAuth with an exact callback and safe return path', async () => {
    const signInWithOAuth = vi.fn().mockResolvedValue({ error: null });
    await startGoogleOAuth(
      clientWithAuth({ signInWithOAuth }),
      '/profile?tab=about',
      'https://app.example',
    );

    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: { redirectTo: 'https://app.example/auth/callback' },
    });
    expect(consumeReturnPath()).toBe('/profile?tab=about');
  });

  it('blocks external, protocol-relative and backslash return targets', () => {
    expect(sanitizeReturnPath('https://evil.example')).toBe('/profile');
    expect(sanitizeReturnPath('//evil.example')).toBe('/profile');
    expect(sanitizeReturnPath('/\\evil.example')).toBe('/profile');
  });

  it('rejects an invalid callback before calling the SDK', async () => {
    const exchangeCodeForSession = vi.fn();
    await expect(
      exchangeOAuthCode(clientWithAuth({ exchangeCodeForSession }), null),
    ).rejects.toThrow('código ausente');
    expect(exchangeCodeForSession).not.toHaveBeenCalled();
  });

  it('exchanges a valid PKCE code through the SDK', async () => {
    const exchangeCodeForSession = vi.fn().mockResolvedValue({ error: null });
    await exchangeOAuthCode(clientWithAuth({ exchangeCodeForSession }), 'one-time-code');
    expect(exchangeCodeForSession).toHaveBeenCalledWith('one-time-code');
  });
});
