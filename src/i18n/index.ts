import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import zh from './locales/zh.json';
import en from './locales/en.json';

// 开发期默认中文，发布再切回英文
const defaultLng: 'zh' | 'en' = 'zh';

void i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      zh: { translation: zh },
      en: { translation: en },
    },
    lng: defaultLng,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;