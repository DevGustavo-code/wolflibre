import { resolveSupabaseConfiguration } from '@/integrations/supabase/configuration';

describe('Supabase configuration', () => {
  it('reports missing public configuration without throwing', () => {
    expect(resolveSupabaseConfiguration('', '')).toMatchObject({ status: 'missing' });
  });

  it('rejects incomplete and unsafe URLs', () => {
    expect(resolveSupabaseConfiguration('javascript:alert(1)', 'public-key')).toMatchObject({
      status: 'invalid',
    });
    expect(resolveSupabaseConfiguration('https://example.supabase.co', '')).toMatchObject({
      status: 'invalid',
    });
  });

  it('accepts HTTPS and localhost development endpoints', () => {
    expect(resolveSupabaseConfiguration('https://example.supabase.co', 'public-key')).toMatchObject(
      { status: 'configured' },
    );
    expect(resolveSupabaseConfiguration('http://127.0.0.1:54321', 'public-key')).toMatchObject({
      status: 'configured',
    });
  });
});
