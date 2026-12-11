import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';

describe('HomePage', () => {
  it('renders the provisional project identity', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'WolfLibre' })).toBeInTheDocument();
    expect(screen.getByText('Conhecimento livre. Código aberto.')).toBeInTheDocument();
    expect(screen.getByText(/GNU AGPL-3.0/)).toBeInTheDocument();
    expect(screen.getByText('Em desenvolvimento')).toBeInTheDocument();
  });
});
