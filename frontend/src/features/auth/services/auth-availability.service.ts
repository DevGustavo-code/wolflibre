import type { PlatformConfig } from '@/config/platform.config';
import type { FeaturesConfig } from '@/config/features.config';

export function hasOfficialLegalConfiguration(config: PlatformConfig): boolean {
  const legal = config.legalDocuments;
  return Boolean(
    legal.operatorName?.trim() &&
    legal.contactUrl?.trim() &&
    legal.termsUrl?.trim() &&
    legal.termsVersion?.trim() &&
    legal.privacyUrl?.trim() &&
    legal.privacyVersion?.trim(),
  );
}

export function isPublicRegistrationAvailable(
  config: PlatformConfig,
  features: FeaturesConfig,
): boolean {
  return (
    features.authentication &&
    features.passwordAuthentication &&
    features.publicRegistration &&
    hasOfficialLegalConfiguration(config)
  );
}
