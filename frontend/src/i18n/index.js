import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en';
import ta from './locales/ta';
import hi from './locales/hi';
import te from './locales/te';
import kn from './locales/kn';
import ml from './locales/ml';

const resources = {
  en: { translation: en },
  ta: { translation: ta },
  hi: { translation: hi },
  te: { translation: te },
  kn: { translation: kn },
  ml: { translation: ml },
};

const savedLang = localStorage.getItem('preferredLanguage') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
