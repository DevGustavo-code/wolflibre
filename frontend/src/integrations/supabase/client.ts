import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { supabaseConfiguration } from './configuration';

export const isSupabaseConfigured = supabaseConfiguration.status === 'configured';

// O cliente é opcional para que a interface inicial funcione sem serviço externo.
export const supabase: SupabaseClient | null =
  supabaseConfiguration.status === 'configured'
    ? createClient(supabaseConfiguration.url, supabaseConfiguration.publishableKey, {
        auth: {
          flowType: 'pkce',
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
        },
      })
    : null;
