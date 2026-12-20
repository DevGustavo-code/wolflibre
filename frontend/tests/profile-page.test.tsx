import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthContext } from '@/features/auth/providers/AuthContext';
import { ProfilePage } from '@/features/profile/pages/ProfilePage';
import { getOwnProfile, updateOwnProfile } from '@/features/profile/services/profile.service';

vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));
vi.mock('@/features/profile/services/profile.service', () => ({
  getOwnProfile: vi.fn(),
  updateOwnProfile: vi.fn(),
}));

describe('ProfilePage', () => {
  it('loads, validates and submits only editable profile fields', async () => {
    vi.mocked(getOwnProfile).mockResolvedValue({
      userId: '00000000-0000-4000-8000-000000000001',
      username: 'wolf_user',
      displayName: 'Wolf',
      fullName: 'Wolf Example',
      phone: '+5511999999999',
      bio: null,
      isPublic: false,
    });
    vi.mocked(updateOwnProfile).mockResolvedValue();
    const user = userEvent.setup();
    render(
      <AuthContext.Provider
        value={{
          status: 'authenticated',
          session: {} as never,
          user: { id: '00000000-0000-4000-8000-000000000001' } as never,
          error: null,
          signOut: vi.fn(),
        }}
      >
        <ProfilePage />
      </AuthContext.Provider>,
    );

    const username = await screen.findByLabelText('Nome de usuário');
    await user.clear(username);
    await user.type(username, 'Invalid@Name');
    await user.click(screen.getByRole('button', { name: 'Salvar perfil' }));
    expect(await screen.findByText(/Use 3 a 32 caracteres/)).toBeInTheDocument();
    expect(updateOwnProfile).not.toHaveBeenCalled();

    await user.clear(username);
    await user.type(username, 'valid_name');
    await user.click(screen.getByRole('button', { name: 'Salvar perfil' }));
    expect(await screen.findByText('Perfil atualizado.')).toBeInTheDocument();
    expect(updateOwnProfile).toHaveBeenCalledWith(
      expect.anything(),
      '00000000-0000-4000-8000-000000000001',
      expect.objectContaining({ username: 'valid_name' }),
    );
  });
});
