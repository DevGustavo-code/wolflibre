import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import {
  settingsFormSchema,
  type ProfileFormValues,
  type SettingsFormValues,
} from '../schemas/profile.schema';

const ownProfileRowSchema = z.object({
  user_id: z.string().uuid(),
  username: z.string().nullable(),
  display_name: z.string().nullable(),
  avatar_url: z.string().nullable(),
  bio: z.string().nullable(),
  is_public: z.boolean(),
});

export interface OwnProfile {
  userId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  isPublic: boolean;
}

export async function getOwnProfile(client: SupabaseClient, userId: string): Promise<OwnProfile> {
  const { data, error } = await client
    .from('profiles')
    .select('user_id,username,display_name,avatar_url,bio,is_public')
    .eq('user_id', userId)
    .single();
  if (error) throw error;
  const row = ownProfileRowSchema.parse(data);
  return {
    userId: row.user_id,
    username: row.username,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    bio: row.bio,
    isPublic: row.is_public,
  };
}

export async function updateOwnProfile(
  client: SupabaseClient,
  userId: string,
  values: ProfileFormValues,
): Promise<void> {
  const { error } = await client
    .from('profiles')
    .update({
      username: values.username || null,
      display_name: values.displayName || null,
      bio: values.bio || null,
    })
    .eq('user_id', userId);
  if (error) throw error;
}

export async function getOwnSettings(
  client: SupabaseClient,
  userId: string,
): Promise<SettingsFormValues> {
  const { data, error } = await client
    .from('user_settings')
    .select('locale,theme')
    .eq('user_id', userId)
    .single();
  if (error) throw error;
  return settingsFormSchema.parse(data);
}

export async function updateOwnSettings(
  client: SupabaseClient,
  userId: string,
  values: SettingsFormValues,
): Promise<void> {
  const { error } = await client.from('user_settings').update(values).eq('user_id', userId);
  if (error) throw error;
}
