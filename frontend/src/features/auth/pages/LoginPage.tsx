import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { featuresConfig } from '@/config/features.config';
import { platformConfig } from '@/config/platform.config';
import { supabase } from '@/integrations/supabase/client';
import { supabaseConfiguration } from '@/integrations/supabase/configuration';
import { useAuth } from '../providers/AuthContext';
import { loginSchema, type LoginValues } from '../schemas/credentials.schema';
import { hasOfficialLegalConfiguration } from '../services/auth-availability.service';
import { AuthenticationError, signInWithEmail, startGoogleOAuth } from '../services/auth.service';
import { sanitizeReturnPath } from '../services/redirect.service';

function loginErrorMessage(error: unknown): string {
  if (error instanceof AuthenticationError) {
    if (error.kind === 'email_not_confirmed') return 'Confirme seu e-mail antes de entrar.';
    if (error.kind === 'rate_limited') return 'Muitas tentativas. Aguarde e tente novamente.';
    if (error.kind === 'invalid_credentials') return 'E-mail ou senha inválidos.';
  }
  return 'Não foi possível entrar. Tente novamente mais tarde.';
}

export function LoginPage() {
  const auth = useAuth();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const returnTo = sanitizeReturnPath(searchParams.get('returnTo'));
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  if (auth.status === 'authenticated') return <Navigate replace to={returnTo} />;

  const unavailable = auth.status === 'unavailable' || !supabase;
  const passwordUnavailable = unavailable || !featuresConfig.passwordAuthentication;
  const googleUnavailable =
    unavailable ||
    !featuresConfig.googleAuthentication ||
    !hasOfficialLegalConfiguration(platformConfig);

  async function handleEmailLogin(values: LoginValues) {
    if (!supabase || passwordUnavailable) return;
    setError(null);
    try {
      await signInWithEmail(supabase, values);
    } catch (caught) {
      setError(loginErrorMessage(caught));
    }
  }

  async function handleGoogleLogin() {
    if (!supabase || googleUnavailable) return;
    setGoogleSubmitting(true);
    setError(null);
    try {
      await startGoogleOAuth(supabase, returnTo);
    } catch {
      setError('Não foi possível iniciar o login com Google. Tente novamente mais tarde.');
      setGoogleSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <section
        className="rounded-[var(--radius)] border bg-surface p-8 shadow-sm"
        aria-labelledby="login-title"
      >
        <img className="mb-5 h-12 w-12" src={platformConfig.logoPath} alt="" />
        <h1 id="login-title" className="text-3xl font-bold text-primary">
          Entrar no {platformConfig.name}
        </h1>
        <p className="mt-3">Entre com e-mail e senha ou continue com sua conta Google.</p>

        {searchParams.get('reason') === 'expired' && (
          <p className="mt-4 rounded-md bg-muted p-3" role="alert">
            Sua sessão expirou. Entre novamente.
          </p>
        )}
        {unavailable && (
          <p className="mt-4 rounded-md bg-muted p-3" role="status">
            Login indisponível nesta instalação.{' '}
            {supabaseConfiguration.status === 'invalid'
              ? supabaseConfiguration.message
              : 'A configuração externa ou sua habilitação ainda está pendente.'}
          </p>
        )}
        {error && (
          <p className="mt-4 text-red-700" role="alert">
            {error}
          </p>
        )}

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => void form.handleSubmit(handleEmailLogin)(event)}
          noValidate
        >
          <label className="block">
            <span className="font-medium">E-mail</span>
            <input
              className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
              type="email"
              autoComplete="email"
              disabled={passwordUnavailable}
              {...form.register('email')}
            />
            {form.formState.errors.email && (
              <span className="text-sm text-red-700" role="alert">
                {form.formState.errors.email.message}
              </span>
            )}
          </label>
          <label className="block">
            <span className="font-medium">Senha</span>
            <input
              className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
              type="password"
              autoComplete="current-password"
              disabled={passwordUnavailable}
              {...form.register('password')}
            />
            {form.formState.errors.password && (
              <span className="text-sm text-red-700" role="alert">
                {form.formState.errors.password.message}
              </span>
            )}
          </label>
          <button
            className="w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={passwordUnavailable || form.formState.isSubmitting}
          >
            Entrar
          </button>
        </form>

        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <span className="text-sm text-muted-foreground">ou</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <button
          className="w-full rounded-md border px-4 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          type="button"
          disabled={googleUnavailable || googleSubmitting}
          onClick={() => void handleGoogleLogin()}
        >
          {googleSubmitting ? 'Redirecionando…' : 'Continuar com Google'}
        </button>

        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <Link className="underline" to="/forgot-password">
            Esqueci minha senha
          </Link>
          <Link className="underline" to="/register">
            Criar conta
          </Link>
          <Link className="underline" to="/privacy">
            Privacidade
          </Link>
          <Link className="underline" to="/terms">
            Termos
          </Link>
          <Link className="underline" to="/">
            Voltar ao início
          </Link>
        </div>
      </section>
    </main>
  );
}
