export interface FeaturesConfig {
  authentication: boolean;
  coursePublishing: boolean;
  assessments: boolean;
  certificates: boolean;
  moderation: boolean;
}

// Recursos futuros permanecem desligados até requisitos e segurança serem aprovados.
export const featuresConfig: Readonly<FeaturesConfig> = {
  // Opt-in por instalação: PD-001/PD-002 ainda precisam de aprovação e configuração externa.
  authentication: import.meta.env.VITE_GOOGLE_AUTH_ENABLED === 'true',
  coursePublishing: false,
  assessments: false,
  certificates: false,
  moderation: false,
};
