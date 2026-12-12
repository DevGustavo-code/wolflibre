import { z } from 'zod';

const emailSchema = z.string().trim().email('Informe um e-mail válido.').max(254);
const passwordSchema = z
  .string()
  .min(12, 'Use pelo menos 12 caracteres.')
  .max(128, 'Use no máximo 128 caracteres.');

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Informe sua senha.').max(128),
});

export const registrationSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Informe seu nome completo.')
      .max(160)
      .refine((value) => /\p{L}.*\p{L}/u.test(value), 'Informe um nome válido.'),
    email: emailSchema,
    phone: z
      .string()
      .trim()
      .refine(
        (value) => value === '' || /^\+[1-9][0-9]{7,14}$/.test(value),
        'Use o formato internacional, como +5511999999999.',
      ),
    password: passwordSchema,
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine(Boolean, 'Confirme a leitura dos termos.'),
    acknowledgePrivacy: z.boolean().refine(Boolean, 'Confirme a ciência da política.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  });

export const recoveryRequestSchema = z.object({ email: emailSchema });

export const passwordResetSchema = z
  .object({ password: passwordSchema, confirmPassword: z.string() })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegistrationValues = z.infer<typeof registrationSchema>;
export type RecoveryRequestValues = z.infer<typeof recoveryRequestSchema>;
export type PasswordResetValues = z.infer<typeof passwordResetSchema>;
