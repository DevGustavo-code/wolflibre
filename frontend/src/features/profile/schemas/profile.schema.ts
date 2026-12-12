import { z } from 'zod';

export const profileFormSchema = z.object({
  username: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || /^[a-z0-9][a-z0-9_-]{2,31}$/.test(value),
      'Use 3 a 32 caracteres: letras minúsculas, números, _ ou -.',
    ),
  displayName: z
    .string()
    .trim()
    .refine((value) => value === '' || value.length <= 80, 'Use no máximo 80 caracteres.'),
  bio: z.string().trim().max(500),
});

export const settingsFormSchema = z.object({
  locale: z.enum(['pt-BR', 'en']),
  theme: z.enum(['light', 'dark', 'system']),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;
export type SettingsFormValues = z.infer<typeof settingsFormSchema>;
