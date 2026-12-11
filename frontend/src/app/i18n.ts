import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { platformConfig } from '@/config/platform.config';
import en from '@/locales/en/common.json';
import ptBR from '@/locales/pt-BR/common.json';

void i18n.use(initReactI18next).init({
  resources: { 'pt-BR': { common: ptBR }, en: { common: en } },
  lng: platformConfig.defaultLocale,
  fallbackLng: 'pt-BR',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});

export { i18n };
