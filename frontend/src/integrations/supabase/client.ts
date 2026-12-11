import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = Boolean(url && publishableKey);

// O cliente é opcional para que a interface inicial funcione sem serviço externo.
export const supabase: SupabaseClient | null =
  url && publishableKey ? createClient(url, publishableKey) : null;
