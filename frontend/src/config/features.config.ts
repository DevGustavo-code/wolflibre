export interface FeaturesConfig {
  authentication: boolean;
  googleAuthentication: boolean;
  passwordAuthentication: boolean;
  publicRegistration: boolean;
  registrationPhoneRequired: boolean;
  courseCatalog: boolean;
  coursePublishing: boolean;
  assessments: boolean;
  certificates: boolean;
  moderation: boolean;
}

// Recursos futuros permanecem desligados até requisitos e segurança serem aprovados.
export const featuresConfig: Readonly<FeaturesConfig> = {
  // Opt-in por instalação após provedor, SMTP e documentos oficiais estarem configurados.
  authentication: import.meta.env.VITE_AUTHENTICATION_ENABLED === 'true',
  googleAuthentication: import.meta.env.VITE_GOOGLE_AUTH_ENABLED === 'true',
  passwordAuthentication: import.meta.env.VITE_PASSWORD_AUTH_ENABLED === 'true',
  // Só habilitar após SMTP, documentos e registro confiável do aceite estarem operacionais.
  publicRegistration: import.meta.env.VITE_PUBLIC_REGISTRATION_ENABLED === 'true',
  registrationPhoneRequired: import.meta.env.VITE_REGISTRATION_PHONE_REQUIRED === 'true',
  // Habilitar somente após migrações, pgTAP e tipos gerados passarem no Database CI.
  courseCatalog: import.meta.env.VITE_COURSE_CATALOG_ENABLED === 'true',
  coursePublishing: false,
  assessments: false,
  certificates: false,
  moderation: false,
};
