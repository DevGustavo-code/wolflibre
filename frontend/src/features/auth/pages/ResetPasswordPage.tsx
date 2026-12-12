import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { passwordResetSchema, type PasswordResetValues } from '../schemas/credentials.schema';
import { exchangeOAuthCode, updateRecoveredPassword } from '../services/auth.service';

const recoveryMarker = 'wolflibre:password-recovery';

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const hasRecoveryInput =
    Boolean(supabase) &&
    (Boolean(params.get('code')) || sessionStorage.getItem(recoveryMarker) === 'true');
  const [state, setState] = useState<'checking' | 'ready' | 'invalid' | 'done'>(() =>
    hasRecoveryInput ? 'checking' : 'invalid',
  );
  const started = useRef(false);
  const form = useForm<PasswordResetValues>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (!supabase || !hasRecoveryInput) return;
    const code = params.get('code');
    if (code) {
      void exchangeOAuthCode(supabase, code)
        .then(() => {
          sessionStorage.setItem(recoveryMarker, 'true');
          setState('ready');
        })
        .catch(() => setState('invalid'));
      return;
    }
    void supabase.auth
      .getSession()
      .then(({ data, error }) => setState(!error && data.session ? 'ready' : 'invalid'));
  }, [hasRecoveryInput, params]);

  async function submit(values: PasswordResetValues) {
    if (!supabase || state !== 'ready') return;
    try {
      await updateRecoveredPassword(supabase, values);
      sessionStorage.removeItem(recoveryMarker);
      await supabase.auth.signOut({ scope: 'local' });
      setState('done');
    } catch {
      setState('invalid');
    }
  }

  if (state === 'checking')
    return (
      <main className="p-6" role="status">
        Validando link de recuperação…
      </main>
    );
  if (state === 'invalid')
    return (
      <main className="mx-auto max-w-lg p-6">
        <h1 className="text-2xl font-bold">Link inválido ou expirado</h1>
        <p className="mt-3" role="alert">
          Solicite um novo link de recuperação.
        </p>
        <Link className="mt-5 inline-block underline" to="/forgot-password">
          Solicitar novo link
        </Link>
      </main>
    );
  if (state === 'done')
    return (
      <main className="mx-auto max-w-lg p-6">
        <h1 className="text-2xl font-bold">Senha atualizada</h1>
        <p className="mt-3" role="status">
          Entre novamente com sua nova senha.
        </p>
        <Link className="mt-5 inline-block underline" to="/login">
          Ir para o login
        </Link>
      </main>
    );
  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <h1 className="text-3xl font-bold">Redefinir senha</h1>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => void form.handleSubmit(submit)(event)}
        noValidate
      >
        <label className="block">
          <span>Nova senha</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            type="password"
            autoComplete="new-password"
            {...form.register('password')}
          />
          {form.formState.errors.password && (
            <span className="text-sm text-red-700" role="alert">
              {form.formState.errors.password.message}
            </span>
          )}
        </label>
        <label className="block">
          <span>Confirmar nova senha</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            type="password"
            autoComplete="new-password"
            {...form.register('confirmPassword')}
          />
          {form.formState.errors.confirmPassword && (
            <span className="text-sm text-red-700" role="alert">
              {form.formState.errors.confirmPassword.message}
            </span>
          )}
        </label>
        <button
          className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-60"
          disabled={form.formState.isSubmitting}
        >
          Atualizar senha
        </button>
      </form>
    </main>
  );
}
