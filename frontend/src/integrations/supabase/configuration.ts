export type SupabaseConfiguration =
  | { status: 'configured'; url: string; publishableKey: string }
  | { status: 'missing'; message: string }
  | { status: 'invalid'; message: string };

function isAllowedSupabaseUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' ||
      (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))
    );
  } catch {
    return false;
  }
}

export function resolveSupabaseConfiguration(
  urlValue = import.meta.env.VITE_SUPABASE_URL,
  keyValue = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
): SupabaseConfiguration {
  const url = urlValue?.trim() ?? '';
  const publishableKey = keyValue?.trim() ?? '';

  if (!url && !publishableKey) {
    return { status: 'missing', message: 'Supabase não está configurado nesta instalação.' };
  }

  if (!url || !publishableKey || !isAllowedSupabaseUrl(url)) {
    return {
      status: 'invalid',
      message: 'A configuração pública do Supabase é inválida ou incompleta.',
    };
  }

  return { status: 'configured', url, publishableKey };
}

export const supabaseConfiguration = resolveSupabaseConfiguration();
