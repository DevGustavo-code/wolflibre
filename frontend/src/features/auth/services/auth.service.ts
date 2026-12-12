import type { SupabaseClient } from '@supabase/supabase-js';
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
