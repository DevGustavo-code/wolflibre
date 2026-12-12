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
  bio: z.string().nullable(),
  is_public: z.boolean(),
});

const privateProfileRowSchema = z.object({
  full_name: z.string().nullable(),
  phone: z.string().nullable(),
});

export interface OwnProfile {
  userId: string;
  username: string | null;
  displayName: string | null;
  fullName: string | null;
  phone: string | null;
  bio: string | null;
  isPublic: boolean;
}

export async function getOwnProfile(client: SupabaseClient, userId: string): Promise<OwnProfile> {
  const { data, error } = await client
    .from('profiles')
    .select('user_id,username,display_name,bio,is_public')
    .eq('user_id', userId)
    .single();
  if (error) throw error;
  const { data: privateData, error: privateError } = await client
    .from('user_private_profiles')
    .select('full_name,phone')
    .eq('user_id', userId)
    .single();
  if (privateError) throw privateError;
  const row = ownProfileRowSchema.parse(data);
  const privateRow = privateProfileRowSchema.parse(privateData);
  return {
    userId: row.user_id,
    username: row.username,
    displayName: row.display_name,
    fullName: privateRow.full_name,
    phone: privateRow.phone,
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
      is_public: values.isPublic,
    })
    .eq('user_id', userId);
  if (error) throw error;
  const { error: privateError } = await client
    .from('user_private_profiles')
    .update({ full_name: values.fullName, phone: values.phone || null })
    .eq('user_id', userId);
  if (privateError) throw privateError;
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
