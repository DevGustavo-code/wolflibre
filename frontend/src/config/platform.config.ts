export interface PlatformConfig {
  name: string;
  slogan: string;
  organizationName: string;
  logoPath: string;
  faviconPath: string;
  defaultLocale: 'pt-BR' | 'en';
  repositoryUrl: string;
  institutionalLinks: ReadonlyArray<{ label: string; url: string }>;
  contact: { publicUrl: string | null };
  legalDocuments: {
    operatorName: string | null;
    contactUrl: string | null;
    termsUrl: string | null;
    termsVersion: string | null;
    privacyUrl: string | null;
    privacyVersion: string | null;
  };
  certificate: { issuerName: string | null; logoPath: string | null };
}

export const platformConfig = {
  name: 'WolfLibre',
  slogan: 'Conhecimento livre. Código aberto.',
  organizationName: 'Comunidade WolfLibre',
  logoPath: '/branding/favicon.svg',
  faviconPath: '/branding/favicon.svg',
  defaultLocale: 'pt-BR',
  repositoryUrl: 'https://github.com/DevGustavo-code/wolflibre',
  institutionalLinks: [],
  contact: { publicUrl: null },
  legalDocuments: {
    operatorName: null,
    contactUrl: null,
    termsUrl: null,
    termsVersion: null,
    privacyUrl: null,
    privacyVersion: null,
  },
  certificate: { issuerName: null, logoPath: null },
} as const satisfies PlatformConfig;
