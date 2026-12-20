import type { SupabaseClient } from '@supabase/supabase-js';
import {
  exchangeOAuthCode,
  registerWithEmail,
  requestPasswordReset,
  signInWithEmail,
  startGoogleOAuth,
  updateRecoveredPassword,
} from '@/features/auth/services/auth.service';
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

describe('password authentication service', () => {
  const registration = {
    fullName: 'Wolf Example',
    email: 'wolf@example.test',
    phone: '+5511999999999',
    password: 'a-long-password',
    confirmPassword: 'a-long-password',
    acceptTerms: true,
    acknowledgePrivacy: true,
  };

  it('registers through Supabase Auth without storing the confirmation field', async () => {
    const signUp = vi.fn().mockResolvedValue({ error: null });
    await registerWithEmail(clientWithAuth({ signUp }), registration, 'https://app.example');
    expect(signUp).toHaveBeenCalledWith({
      email: registration.email,
      password: registration.password,
      options: {
        emailRedirectTo: 'https://app.example/verify-email',
        data: { full_name: registration.fullName, phone: registration.phone },
      },
    });
  });

  it('uses neutral handling for a duplicate registration', async () => {
    const signUp = vi.fn().mockResolvedValue({ error: { code: 'user_already_exists' } });
    await expect(
      registerWithEmail(clientWithAuth({ signUp }), registration),
    ).resolves.toBeUndefined();
  });

  it('signs in with email and password and rejects invalid credentials', async () => {
    const signInWithPassword = vi
      .fn()
      .mockResolvedValueOnce({ error: null })
      .mockResolvedValueOnce({ error: { code: 'invalid_credentials' } });
    const client = clientWithAuth({ signInWithPassword });
    await expect(
      signInWithEmail(client, { email: registration.email, password: registration.password }),
    ).resolves.toBeUndefined();
    await expect(
      signInWithEmail(client, { email: registration.email, password: 'wrong' }),
    ).rejects.toMatchObject({ kind: 'invalid_credentials' });
  });

  it('classifies an unconfirmed account', async () => {
    const client = clientWithAuth({
      signInWithPassword: vi.fn().mockResolvedValue({ error: { code: 'email_not_confirmed' } }),
    });
    await expect(
      signInWithEmail(client, { email: registration.email, password: registration.password }),
    ).rejects.toMatchObject({ kind: 'email_not_confirmed' });
  });

  it('requests recovery with an exact redirect and updates only the current user', async () => {
    const resetPasswordForEmail = vi.fn().mockResolvedValue({ error: null });
    await requestPasswordReset(
      clientWithAuth({ resetPasswordForEmail }),
      { email: registration.email },
      'https://app.example',
    );
    expect(resetPasswordForEmail).toHaveBeenCalledWith(registration.email, {
      redirectTo: 'https://app.example/reset-password',
    });
    const updateUser = vi.fn().mockResolvedValue({ error: null });
    await updateRecoveredPassword(clientWithAuth({ updateUser }), {
      password: registration.password,
      confirmPassword: registration.password,
    });
    expect(updateUser).toHaveBeenCalledWith({ password: registration.password });
  });
});
