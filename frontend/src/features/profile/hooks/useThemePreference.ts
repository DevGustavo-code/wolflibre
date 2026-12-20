import { useEffect } from 'react';
import type { SettingsFormValues } from '../schemas/profile.schema';

export function applyThemePreference(theme: SettingsFormValues['theme']): () => void {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    const dark = theme === 'dark' || (theme === 'system' && media.matches);
    document.documentElement.classList.toggle('dark', dark);
  };
  apply();
  if (theme === 'system') media.addEventListener('change', apply);
  return () => media.removeEventListener('change', apply);
}

export function useThemePreference(theme: SettingsFormValues['theme']) {
  useEffect(() => applyThemePreference(theme), [theme]);
}
