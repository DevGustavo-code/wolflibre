import { applyThemePreference } from '@/features/profile/hooks/useThemePreference';

describe('theme preference', () => {
  afterEach(() => document.documentElement.classList.remove('dark'));

  it('applies and removes the dark theme token class', () => {
    const cleanup = applyThemePreference('dark');
    expect(document.documentElement).toHaveClass('dark');
    cleanup();
    applyThemePreference('light')();
    expect(document.documentElement).not.toHaveClass('dark');
  });
});
