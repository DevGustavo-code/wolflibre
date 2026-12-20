import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { featuresConfig } from '@/config/features.config';
import { platformConfig } from '@/config/platform.config';
import { supabase } from '@/integrations/supabase/client';
import { registrationSchema, type RegistrationValues } from '../schemas/credentials.schema';
import { isPublicRegistrationAvailable } from '../services/auth-availability.service';
import { registerWithEmail } from '../services/auth.service';

export function RegisterPage() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const available =
    Boolean(supabase) && isPublicRegistrationAvailable(platformConfig, featuresConfig);
  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
      acknowledgePrivacy: false,
    },
  });

  async function submit(values: RegistrationValues) {
    if (!supabase || !available) return;
    if (featuresConfig.registrationPhoneRequired && !values.phone) {
      form.setError('phone', { message: 'Informe o telefone desta instalação.' });
      return;
    }
    setFeedback(null);
    try {
      await registerWithEmail(supabase, values);
      setFeedback(
        'Se o cadastro puder ser concluído, você receberá instruções no e-mail informado.',
      );
      form.reset();
    } catch {
      setFeedback('Não foi possível concluir a solicitação. Aguarde e tente novamente.');
    }
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <h1 className="text-3xl font-bold">Criar conta</h1>
      <p className="mt-2 text-muted-foreground">
        Seus dados de contato são privados. O telefone não será usado para autenticação.
      </p>
      {!available && (
        <p className="mt-4 rounded-md bg-muted p-3" role="status">
          O cadastro público permanece indisponível até esta instalação configurar o serviço de
          autenticação, o responsável, o contato e os documentos jurídicos oficiais.
        </p>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => void form.handleSubmit(submit)(event)}
        noValidate
      >
        <Field label="Nome completo" error={form.formState.errors.fullName?.message}>
          <input autoComplete="name" disabled={!available} {...form.register('fullName')} />
        </Field>
        <Field label="E-mail" error={form.formState.errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            disabled={!available}
            {...form.register('email')}
          />
        </Field>
        <Field
          label={`Telefone${featuresConfig.registrationPhoneRequired ? '' : ' (opcional)'}`}
          error={form.formState.errors.phone?.message}
        >
          <input
            type="tel"
            autoComplete="tel"
            placeholder="+5511999999999"
            disabled={!available}
            {...form.register('phone')}
          />
        </Field>
        <Field label="Senha" error={form.formState.errors.password?.message}>
          <input
            type="password"
            autoComplete="new-password"
            disabled={!available}
            {...form.register('password')}
          />
        </Field>
        <Field label="Confirmar senha" error={form.formState.errors.confirmPassword?.message}>
          <input
            type="password"
            autoComplete="new-password"
            disabled={!available}
            {...form.register('confirmPassword')}
          />
        </Field>
        <label className="flex gap-2">
          <input type="checkbox" disabled={!available} {...form.register('acceptTerms')} />
          <span>
            Li e aceito os{' '}
            <Link className="underline" to="/terms">
              termos de uso
            </Link>
            .
          </span>
        </label>
        {form.formState.errors.acceptTerms && (
          <p className="text-sm text-red-700" role="alert">
            {form.formState.errors.acceptTerms.message}
          </p>
        )}
        <label className="flex gap-2">
          <input type="checkbox" disabled={!available} {...form.register('acknowledgePrivacy')} />
          <span>
            Estou ciente da{' '}
            <Link className="underline" to="/privacy">
              política de privacidade
            </Link>
            .
          </span>
        </label>
        {form.formState.errors.acknowledgePrivacy && (
          <p className="text-sm text-red-700" role="alert">
            {form.formState.errors.acknowledgePrivacy.message}
          </p>
        )}
        <button
          className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-60"
          disabled={!available || form.formState.isSubmitting}
          type="submit"
        >
          Criar conta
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

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactElement<{ className?: string }>;
}) {
  return (
    <label className="block">
      <span className="font-medium">{label}</span>
      <span className="mt-1 block [&>input]:w-full [&>input]:rounded-md [&>input]:border [&>input]:bg-surface [&>input]:px-3 [&>input]:py-2">
        {children}
      </span>
      {error && (
        <span className="text-sm text-red-700" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
