import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';
import { AuthContext, type AuthContextValue } from '@/features/auth/providers/AuthContext';

const signOut = vi.fn().mockResolvedValue(undefined);

function renderRoute(value: AuthContextValue) {
  render(
    <AuthContext.Provider value={value}>
      <MemoryRouter initialEntries={['/profile']}>
        <Routes>
          <Route path="/login" element={<h1>Login</h1>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<h1>Private profile</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>,
  );
}

describe('ProtectedRoute', () => {
  it('redirects unauthenticated visitors', () => {
    renderRoute({ status: 'unauthenticated', session: null, user: null, error: null, signOut });
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
  });

  it('renders authenticated content', () => {
    renderRoute({
      status: 'authenticated',
      session: {} as never,
      user: {} as never,
      error: null,
      signOut,
    });
    expect(screen.getByRole('heading', { name: 'Private profile' })).toBeInTheDocument();
  });

  it('shows a closed state when Supabase is unavailable', () => {
    renderRoute({ status: 'unavailable', session: null, user: null, error: null, signOut });
    expect(screen.getByRole('heading', { name: 'Autenticação indisponível' })).toBeInTheDocument();
  });
});
