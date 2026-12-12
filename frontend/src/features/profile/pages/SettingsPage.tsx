import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { i18n } from '@/app/i18n';
import { useAuth } from '@/features/auth/providers/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useThemePreference } from '../hooks/useThemePreference';
import { settingsFormSchema, type SettingsFormValues } from '../schemas/profile.schema';
import { getOwnSettings, updateOwnSettings } from '../services/profile.service';

export function SettingsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: { locale: 'pt-BR', theme: 'system' },
  });
  const theme = useWatch({ control: form.control, name: 'theme' });
  useThemePreference(theme);

  useEffect(() => {
    if (!supabase || !user) return;
    let active = true;
    void getOwnSettings(supabase, user.id)
      .then(async (settings) => {
        if (!active) return;
        form.reset(settings);
        await i18n.changeLanguage(settings.locale);
      })
      .catch(
        () =>
          active &&
          setFeedback(
            'Não foi possível carregar as preferências; os padrões locais foram mantidos.',
          ),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [form, user]);

  async function submit(values: SettingsFormValues) {
    if (!supabase || !user) return;
    setFeedback(null);
    try {
      await updateOwnSettings(supabase, user.id, values);
      await i18n.changeLanguage(values.locale);
      setFeedback('Preferências atualizadas.');
    } catch {
      setFeedback('A aparência local foi mantida, mas não foi possível persistir as preferências.');
    }
  }

  if (loading)
    return (
      <main className="p-6" role="status">
        Carregando configurações…
      </main>
    );

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-3xl font-bold">{t('settings.title')}</h1>
      <form className="mt-8 space-y-5" onSubmit={(event) => void form.handleSubmit(submit)(event)}>
        <label className="block">
          <span className="font-medium">{t('settings.language')}</span>
          <select
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            {...form.register('locale')}
          >
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en">English</option>
          </select>
        </label>
        <label className="block">
          <span className="font-medium">{t('settings.theme')}</span>
          <select
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            {...form.register('theme')}
          >
            <option value="system">{t('settings.system')}</option>
            <option value="light">{t('settings.light')}</option>
            <option value="dark">{t('settings.dark')}</option>
          </select>
        </label>
        <button
          className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground"
          type="submit"
        >
          {t('settings.save')}
        </button>
        {feedback && <p role="status">{feedback}</p>}
      </form>
    </main>
  );
}
