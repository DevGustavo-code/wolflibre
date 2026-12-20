import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../providers/AuthContext';

export function ProtectedRoute() {
  const auth = useAuth();
  const location = useLocation();

  if (auth.status === 'initializing') {
    return (
      <main className="p-6" role="status">
        Verificando sessão…
      </main>
    );
  }

  if (auth.status === 'unavailable') {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">Autenticação indisponível</h1>
        <p className="mt-3">Esta instalação ainda não habilitou o serviço de autenticação.</p>
      </main>
    );
  }

  if (auth.status !== 'authenticated') {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    const reason = auth.status === 'expired' ? '&reason=expired' : '';
    return <Navigate replace to={`/login?returnTo=${encodeURIComponent(returnTo)}${reason}`} />;
  }

  return <Outlet />;
}
