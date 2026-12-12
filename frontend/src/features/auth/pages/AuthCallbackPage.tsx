import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { exchangeOAuthCode } from '../services/auth.service';
import { consumeReturnPath } from '../services/redirect.service';

export function AuthCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const started = useRef(false);
  const providerError = searchParams.get('error_description') ?? searchParams.get('error');
  const invalidCallback = !supabase || providerError || !searchParams.get('code');
  const [exchangeError, setExchangeError] = useState<string | null>(null);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    if (invalidCallback || !supabase) {
      consumeReturnPath();
      return;
    }

    void exchangeOAuthCode(supabase, searchParams.get('code'))
      .then(() => navigate(consumeReturnPath(), { replace: true }))
      .catch(() => {
        consumeReturnPath();
        setExchangeError(
          'Não foi possível validar o retorno da autenticação. Inicie o login novamente.',
        );
      });
  }, [invalidCallback, navigate, searchParams]);

  const error =
    exchangeError ??
    (invalidCallback
      ? providerError
        ? 'O login foi cancelado ou recusado pelo provedor.'
        : 'O retorno de autenticação é inválido ou a configuração está indisponível.'
      : null);

  if (error) {
    return (
      <main className="mx-auto max-w-xl p-6">
        <h1 className="text-2xl font-bold">Falha na autenticação</h1>
        <p className="mt-3" role="alert">
          {error}
        </p>
        <Link className="mt-5 inline-block underline" to="/login">
          Voltar ao login
        </Link>
      </main>
    );
  }

  return (
    <main className="p-6" role="status">
      Concluindo autenticação…
    </main>
  );
}
