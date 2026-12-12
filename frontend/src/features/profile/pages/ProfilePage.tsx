import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/features/auth/providers/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { profileFormSchema, type ProfileFormValues } from '../schemas/profile.schema';
import { getOwnProfile, updateOwnProfile } from '../services/profile.service';

export function ProfilePage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { username: '', displayName: '', bio: '' },
  });

  useEffect(() => {
    if (!supabase || !user) return;
    let active = true;
    void getOwnProfile(supabase, user.id)
      .then((profile) => {
        if (!active) return;
        form.reset({
          username: profile.username ?? '',
          displayName: profile.displayName ?? '',
          bio: profile.bio ?? '',
        });
      })
      .catch(() => active && setLoadError('Não foi possível carregar seu perfil.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [form, user]);

  async function submit(input: ProfileFormValues) {
    if (!supabase || !user) return;
    setFeedback(null);
    const values = profileFormSchema.parse(input);
    try {
      await updateOwnProfile(supabase, user.id, values);
      setFeedback('Perfil atualizado.');
    } catch {
      setFeedback('Não foi possível salvar o perfil. Verifique os dados e tente novamente.');
    }
  }

  if (loading)
    return (
      <main className="p-6" role="status">
        Carregando perfil…
      </main>
    );
  if (loadError)
    return (
      <main className="p-6" role="alert">
        {loadError}
      </main>
    );

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-3xl font-bold">Meu perfil</h1>
      <p className="mt-2 text-muted-foreground">
        Seu e-mail não é publicado. Avatar e visibilidade pública aguardam as decisões
        PD-003/PD-004.
      </p>
      <form
        className="mt-8 space-y-5"
        onSubmit={(event) => void form.handleSubmit(submit)(event)}
        noValidate
      >
        <label className="block">
          <span className="font-medium">Nome de usuário</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            autoComplete="username"
            {...form.register('username')}
          />
          {form.formState.errors.username && (
            <span className="mt-1 block text-sm text-red-700" role="alert">
              {form.formState.errors.username.message}
            </span>
          )}
        </label>
        <label className="block">
          <span className="font-medium">Nome de exibição</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            maxLength={80}
            {...form.register('displayName')}
          />
          {form.formState.errors.displayName && (
            <span className="mt-1 block text-sm text-red-700" role="alert">
              {form.formState.errors.displayName.message}
            </span>
          )}
        </label>
        <label className="block">
          <span className="font-medium">Biografia opcional</span>
          <textarea
            className="mt-1 min-h-32 w-full rounded-md border bg-surface px-3 py-2"
            maxLength={500}
            {...form.register('bio')}
          />
          {form.formState.errors.bio && (
            <span className="mt-1 block text-sm text-red-700" role="alert">
              {form.formState.errors.bio.message}
            </span>
          )}
        </label>
        <button
          className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-60"
          disabled={form.formState.isSubmitting}
          type="submit"
        >
          Salvar perfil
        </button>
        {feedback && <p role="status">{feedback}</p>}
      </form>
    </main>
  );
}
