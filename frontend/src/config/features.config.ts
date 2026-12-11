export interface FeaturesConfig {
  authentication: boolean;
  coursePublishing: boolean;
  assessments: boolean;
  certificates: boolean;
  moderation: boolean;
}

// Recursos futuros permanecem desligados até requisitos e segurança serem aprovados.
export const featuresConfig: Readonly<FeaturesConfig> = {
  authentication: false,
  coursePublishing: false,
  assessments: false,
  certificates: false,
  moderation: false,
};
