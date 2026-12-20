import { profileFormSchema, settingsFormSchema } from '@/features/profile/schemas/profile.schema';

describe('profile validation', () => {
  it('accepts allowed own-profile fields', () => {
    expect(
      profileFormSchema.parse({
        fullName: 'Wolf Example',
        phone: '+5511999999999',
        username: 'wolf_user',
        displayName: 'Wolf',
        bio: '',
        isPublic: false,
      }),
    ).toEqual({
      fullName: 'Wolf Example',
      phone: '+5511999999999',
      username: 'wolf_user',
      displayName: 'Wolf',
      bio: '',
      isPublic: false,
    });
  });

  it('rejects invalid usernames and oversized biography', () => {
    expect(
      profileFormSchema.safeParse({
        fullName: 'Wolf Example',
        phone: '',
        username: 'Email@Example.com',
        displayName: 'Wolf',
        bio: '',
        isPublic: false,
      }).success,
    ).toBe(false);
    expect(
      profileFormSchema.safeParse({
        fullName: 'Wolf Example',
        phone: '',
        username: 'wolf',
        displayName: 'Wolf',
        bio: 'x'.repeat(501),
        isPublic: false,
      }).success,
    ).toBe(false);
    expect(
      profileFormSchema.safeParse({
        fullName: 'Wolf Example',
        phone: '1199999',
        username: 'wolf',
        displayName: 'Wolf',
        bio: '',
        isPublic: false,
      }).success,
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
