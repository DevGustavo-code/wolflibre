import { render, screen } from '@testing-library/react';
import { InitialsAvatar } from '@/features/profile/components/InitialsAvatar';
import { getInitials } from '@/features/profile/utils/initials';

describe('initials avatar', () => {
  it('uses the first and last names without external images', () => {
    expect(getInitials('Maria da Silva')).toBe('MS');
    render(<InitialsAvatar name="Maria da Silva" />);
    expect(screen.getByLabelText('Avatar de Maria da Silva')).toHaveTextContent('MS');
    expect(document.querySelector('img')).toBeNull();
  });
});
