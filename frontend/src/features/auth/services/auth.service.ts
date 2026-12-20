import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  LoginValues,
  PasswordResetValues,
  RecoveryRequestValues,
  RegistrationValues,
} from '../schemas/credentials.schema';
import { saveReturnPath } from './redirect.service';

export async function startGoogleOAuth(
  client: SupabaseClient,
  returnTo: string | null,
  origin = window.location.origin,
): Promise<void> {
  saveReturnPath(returnTo);
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${origin}/auth/callback` },
  });

  if (error) throw error;
}

export async function exchangeOAuthCode(
  client: SupabaseClient,
  code: string | null,
): Promise<void> {
  if (!code?.trim()) throw new Error('Callback OAuth inválido: código ausente.');
  const { error } = await client.auth.exchangeCodeForSession(code);
  if (error) throw error;
}

export type AuthenticationFailure =
  'invalid_credentials' | 'email_not_confirmed' | 'rate_limited' | 'unavailable';

export class AuthenticationError extends Error {
  constructor(public readonly kind: AuthenticationFailure) {
    super(kind);
  }
}

function classifyAuthError(error: { code?: string } | null): AuthenticationError {
  if (error?.code === 'email_not_confirmed') return new AuthenticationError('email_not_confirmed');
  if (error?.code === 'invalid_credentials') return new AuthenticationError('invalid_credentials');
  if (error?.code === 'over_request_rate_limit' || error?.code === 'over_email_send_rate_limit') {
    return new AuthenticationError('rate_limited');
  }
  return new AuthenticationError('unavailable');
}

export async function signInWithEmail(client: SupabaseClient, values: LoginValues): Promise<void> {
  const { error } = await client.auth.signInWithPassword({
    email: values.email,
    password: values.password,
  });
  if (error) throw classifyAuthError(error);
}

export async function registerWithEmail(
  client: SupabaseClient,
  values: RegistrationValues,
  origin = window.location.origin,
): Promise<void> {
  const { error } = await client.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      emailRedirectTo: `${origin}/verify-email`,
      data: { full_name: values.fullName, phone: values.phone || null },
    },
  });
  if (error && !['user_already_exists', 'email_exists'].includes(error.code ?? '')) {
    throw classifyAuthError(error);
  }
}

export async function requestPasswordReset(
  client: SupabaseClient,
  values: RecoveryRequestValues,
  origin = window.location.origin,
): Promise<void> {
  const { error } = await client.auth.resetPasswordForEmail(values.email, {
    redirectTo: `${origin}/reset-password`,
  });
  if (error && error.code !== 'user_not_found') throw classifyAuthError(error);
}

export async function updateRecoveredPassword(
  client: SupabaseClient,
  values: PasswordResetValues,
): Promise<void> {
  const { error } = await client.auth.updateUser({ password: values.password });
  if (error) throw classifyAuthError(error);
}

export async function resendSignupConfirmation(
  client: SupabaseClient,
  email: string,
  origin = window.location.origin,
): Promise<void> {
  const { error } = await client.auth.resend({
    type: 'signup',
    email,
    options: { emailRedirectTo: `${origin}/verify-email` },
  });
  if (error && error.code !== 'user_not_found') throw classifyAuthError(error);
}
