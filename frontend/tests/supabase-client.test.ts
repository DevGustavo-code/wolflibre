import { isSupabaseConfigured, supabase } from '@/integrations/supabase/client';

describe('optional Supabase integration', () => {
  it('loads safely without external credentials', () => {
    expect(isSupabaseConfigured).toBe(false);
    expect(supabase).toBeNull();
  });
});
