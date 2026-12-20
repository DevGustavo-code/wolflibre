import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '@/features/auth/providers/AuthContext';
import { LoginPage } from '@/features/auth/pages/LoginPage';

describe('LoginPage', () => {
  it('renders white-label identity and a safe unavailable state without credentials', () => {
    render(
      <AuthContext.Provider
        value={{ status: 'unavailable', session: null, user: null, error: null, signOut: vi.fn() }}
      >
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </AuthContext.Provider>,
    );
    expect(screen.getByRole('heading', { name: 'Entrar no WolfLibre' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continuar com Google' })).toBeDisabled();
    expect(screen.getByText(/Login indisponível/)).toBeInTheDocument();
  });
});
