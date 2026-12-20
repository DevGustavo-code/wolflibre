import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { featuresConfig } from '@/config/features.config';
import { supabase } from '@/integrations/supabase/client';
import { recoveryRequestSchema, type RecoveryRequestValues } from '../schemas/credentials.schema';
import { requestPasswordReset } from '../services/auth.service';

export function ForgotPasswordPage() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const available =
    Boolean(supabase) && featuresConfig.authentication && featuresConfig.passwordAuthentication;
  const form = useForm<RecoveryRequestValues>({
    resolver: zodResolver(recoveryRequestSchema),
    defaultValues: { email: '' },
  });

  async function submit(values: RecoveryRequestValues) {
    if (!supabase || !available) return;
    try {
      await requestPasswordReset(supabase, values);
      setFeedback('Se houver uma conta elegível, enviaremos instruções ao e-mail informado.');
    } catch {
      setFeedback('Não foi possível processar a solicitação agora. Aguarde e tente novamente.');
    }
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <h1 className="text-3xl font-bold">Recuperar acesso</h1>
      <p className="mt-2">Informe seu e-mail. A resposta não revela se existe uma conta.</p>
      {!available && (
        <p className="mt-4 rounded-md bg-muted p-3" role="status">
          Recuperação de senha indisponível nesta instalação.
        </p>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => void form.handleSubmit(submit)(event)}
        noValidate
      >
        <label className="block">
          <span className="font-medium">E-mail</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            type="email"
            autoComplete="email"
            disabled={!available}
            {...form.register('email')}
          />
          {form.formState.errors.email && (
            <span className="text-sm text-red-700" role="alert">
              {form.formState.errors.email.message}
            </span>
          )}
        </label>
        <button
          className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-60"
          disabled={!available || form.formState.isSubmitting}
        >
          Enviar instruções
        </button>
      </form>
      {feedback && (
        <p className="mt-4" role="status">
          {feedback}
        </p>
      )}
      <Link className="mt-6 inline-block underline" to="/login">
        Voltar ao login
      </Link>
    </main>
  );
}
