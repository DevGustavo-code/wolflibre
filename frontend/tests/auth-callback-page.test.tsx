import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthCallbackPage } from '@/features/auth/pages/AuthCallbackPage';

describe('AuthCallbackPage', () => {
  it('rejects a callback without code and does not fabricate a session', async () => {
    render(
      <MemoryRouter initialEntries={['/auth/callback?next=https://evil.example']}>
        <AuthCallbackPage />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole('heading', { name: 'Falha na autenticação' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/retorno de autenticação é inválido/)).toBeInTheDocument();
  });
});
