import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@i18n/en.json';
import te from '@i18n/te.json';
import hi from '@i18n/hi.json';
import ta from '@i18n/ta.json';

void i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      en: { translation: en },
      te: { translation: te },
      hi: { translation: hi },
      ta: { translation: ta }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
