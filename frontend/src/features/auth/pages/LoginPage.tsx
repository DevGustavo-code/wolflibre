import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { platformConfig } from '@/config/platform.config';
import { supabase } from '@/integrations/supabase/client';
import { supabaseConfiguration } from '@/integrations/supabase/configuration';
import { useAuth } from '../providers/AuthContext';
import { startGoogleOAuth } from '../services/auth.service';
import { sanitizeReturnPath } from '../services/redirect.service';

export function LoginPage() {
  const auth = useAuth();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const returnTo = sanitizeReturnPath(searchParams.get('returnTo'));

  if (auth.status === 'authenticated') return <Navigate replace to={returnTo} />;

  const unavailable = auth.status === 'unavailable' || !supabase;

  async function handleGoogleLogin() {
    if (!supabase || unavailable) return;
    setSubmitting(true);
    setError(null);
    try {
      await startGoogleOAuth(supabase, returnTo);
    } catch {
      setError('Não foi possível iniciar o login. Tente novamente mais tarde.');
      setSubmitting(false);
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
        <p className="mt-3">
          Use sua identidade Google para acessar sua área de aprendizagem e criação.
        </p>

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

        <button
          className="mt-6 w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
          type="button"
          disabled={unavailable || submitting}
          onClick={() => void handleGoogleLogin()}
        >
          {submitting ? 'Redirecionando…' : 'Continuar com Google'}
        </button>

        <p className="mt-5 text-sm text-muted-foreground">
          Antes de habilitar o cadastro, esta instalação deve publicar seus próprios termos e
          política de privacidade.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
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
