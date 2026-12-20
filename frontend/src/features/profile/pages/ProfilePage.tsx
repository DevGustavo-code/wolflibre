import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useAuth } from '@/features/auth/providers/AuthContext';
import { featuresConfig } from '@/config/features.config';
import { supabase } from '@/integrations/supabase/client';
import { InitialsAvatar } from '../components/InitialsAvatar';
import { profileFormSchema, type ProfileFormValues } from '../schemas/profile.schema';
import { getOwnProfile, updateOwnProfile } from '../services/profile.service';

export function ProfilePage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      username: '',
      displayName: '',
      bio: '',
      isPublic: false,
    },
  });
  const displayName = useWatch({ control: form.control, name: 'displayName' });
  const fullName = useWatch({ control: form.control, name: 'fullName' });

  useEffect(() => {
    if (!supabase || !user) return;
    let active = true;
    void getOwnProfile(supabase, user.id)
      .then((profile) => {
        if (!active) return;
        form.reset({
          fullName: profile.fullName ?? '',
          phone: profile.phone ?? '',
          username: profile.username ?? '',
          displayName: profile.displayName ?? '',
          bio: profile.bio ?? '',
          isPublic: profile.isPublic,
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
    if (featuresConfig.registrationPhoneRequired && !values.phone) {
      form.setError('phone', { message: 'Informe o telefone desta instalação.' });
      return;
    }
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
      <div className="mt-5">
        <InitialsAvatar name={displayName || fullName} />
      </div>
      <p className="mt-2 text-muted-foreground">
        Nome completo, e-mail e telefone permanecem privados. O avatar usa apenas suas iniciais.
      </p>
      <form
        className="mt-8 space-y-5"
        onSubmit={(event) => void form.handleSubmit(submit)(event)}
        noValidate
      >
        <label className="block">
          <span className="font-medium">Nome completo (privado)</span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            autoComplete="name"
            {...form.register('fullName')}
          />
          {form.formState.errors.fullName && (
            <span className="text-sm text-red-700" role="alert">
              {form.formState.errors.fullName.message}
            </span>
          )}
        </label>
        <label className="block">
          <span className="font-medium">
            Telefone privado{featuresConfig.registrationPhoneRequired ? '' : ' (opcional)'}
          </span>
          <input
            className="mt-1 w-full rounded-md border bg-surface px-3 py-2"
            type="tel"
            autoComplete="tel"
            placeholder="+5511999999999"
            {...form.register('phone')}
          />
          {form.formState.errors.phone && (
            <span className="text-sm text-red-700" role="alert">
              {form.formState.errors.phone.message}
            </span>
          )}
        </label>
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
        <label className="flex gap-3 rounded-md border p-4">
          <input type="checkbox" {...form.register('isPublic')} />
          <span>
            <strong>Disponibilizar perfil público</strong>
            <span className="mt-1 block text-sm text-muted-foreground">
              Somente nome de exibição, biografia e avatar por iniciais poderão ser mostrados. Dados
              de contato continuarão privados.
            </span>
          </span>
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
