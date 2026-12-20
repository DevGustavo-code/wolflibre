import { featuresConfig } from '@/config/features.config';
import { platformConfig } from '@/config/platform.config';

describe('white-label configuration', () => {
  it('centralizes installation identity and source location', () => {
    expect(platformConfig.name).toBe('WolfLibre');
    expect(platformConfig.repositoryUrl).toMatch(/^https:\/\//);
    expect(platformConfig.defaultLocale).toBe('pt-BR');
  });

  it('keeps unimplemented business features disabled', () => {
    expect(Object.values(featuresConfig).every((enabled) => !enabled)).toBe(true);
  });
});
