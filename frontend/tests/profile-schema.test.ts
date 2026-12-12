import { profileFormSchema, settingsFormSchema } from '@/features/profile/schemas/profile.schema';

describe('profile validation', () => {
  it('accepts allowed own-profile fields', () => {
    expect(
      profileFormSchema.parse({ username: 'wolf_user', displayName: 'Wolf', bio: '' }),
    ).toEqual({
      username: 'wolf_user',
      displayName: 'Wolf',
      bio: '',
    });
  });

  it('rejects invalid usernames and oversized biography', () => {
    expect(
      profileFormSchema.safeParse({ username: 'Email@Example.com', displayName: 'Wolf', bio: '' })
        .success,
    ).toBe(false);
    expect(
      profileFormSchema.safeParse({ username: 'wolf', displayName: 'Wolf', bio: 'x'.repeat(501) })
        .success,
    ).toBe(false);
  });

  it('restricts locale and theme to supported values', () => {
    expect(settingsFormSchema.parse({ locale: 'pt-BR', theme: 'system' })).toEqual({
      locale: 'pt-BR',
      theme: 'system',
    });
    expect(settingsFormSchema.safeParse({ locale: 'invalid', theme: 'neon' }).success).toBe(false);
  });
});
