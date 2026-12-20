import { registrationSchema } from '@/features/auth/schemas/credentials.schema';

const valid = {
  fullName: 'Wolf Example',
  email: 'wolf@example.test',
  phone: '+5511999999999',
  password: 'correct horse battery staple',
  confirmPassword: 'correct horse battery staple',
  acceptTerms: true,
  acknowledgePrivacy: true,
};

describe('registration validation', () => {
  it('accepts valid long credentials', () =>
    expect(registrationSchema.safeParse(valid).success).toBe(true));
  it.each([
    ['name', { fullName: 'A' }],
    ['email', { email: 'not-email' }],
    ['phone', { phone: '11999999999' }],
    ['password', { password: 'short', confirmPassword: 'short' }],
    ['confirmation', { confirmPassword: 'different-password' }],
  ])('rejects invalid %s', (_label, change) =>
    expect(registrationSchema.safeParse({ ...valid, ...change }).success).toBe(false),
  );
  it('requires explicit legal acknowledgements', () =>
    expect(registrationSchema.safeParse({ ...valid, acceptTerms: false }).success).toBe(false));
});
