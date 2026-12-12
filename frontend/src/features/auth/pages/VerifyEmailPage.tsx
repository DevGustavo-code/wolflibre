import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { recoveryRequestSchema, type RecoveryRequestValues } from '../schemas/credentials.schema';
import { exchangeOAuthCode, resendSignupConfirmation } from '../services/auth.service';

export function VerifyEmailPage() {
  const [params] = useSearchParams();
  const [feedback, setFeedback] = useState(
    'Verifique sua caixa de entrada para confirmar o cadastro.',
  );
  const started = useRef(false);
  const form = useForm<RecoveryRequestValues>({
    resolver: zodResolver(recoveryRequestSchema),
    defaultValues: { email: '' },
  });

  useEffect(() => {
    const code = params.get('code');
    if (!code || !supabase || started.current) return;
    started.current = true;
    void exchangeOAuthCode(supabase, code)
      .then(() => setFeedback('E-mail confirmado. Sua conta está pronta para entrar.'))
      .catch(() =>
        setFeedback('O link de confirmação é inválido ou expirou. Solicite um novo link.'),
      );
  }, [params]);

  async function resend(values: RecoveryRequestValues) {
    if (!supabase) return;
    try {
      await resendSignupConfirmation(supabase, values.email);
    } finally {
      setFeedback('Se houver um cadastro pendente, enviaremos novas instruções.');
    }
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <h1 className="text-3xl font-bold">Confirmar e-mail</h1>
      <p className="mt-3" role="status">
        {feedback}
      </p>
      <form
        className="mt-6 space-y-3"
        onSubmit={(event) => void form.handleSubmit(resend)(event)}
        noValidate
      >
        <label className="block">
          <span>E-mail para reenvio</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            type="email"
            autoComplete="email"
            disabled={!supabase}
            {...form.register('email')}
          />
          {form.formState.errors.email && (
            <span className="text-sm text-red-700" role="alert">
              {form.formState.errors.email.message}
            </span>
          )}
        </label>
        <button
          className="rounded-md border px-4 py-2 disabled:opacity-60"
          disabled={!supabase || form.formState.isSubmitting}
        >
          Reenviar confirmação
        </button>
      </form>
      <Link className="mt-6 inline-block underline" to="/login">
        Ir para o login
      </Link>
    </main>
  );
}
