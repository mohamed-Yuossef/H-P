import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Initialize i18n synchronously with default resources
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {}
      },
      ar: {
        translation: {}
      }
    },
    lng: localStorage.getItem('language') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

// Load translations asynchronously after initialization
const loadTranslations = async () => {
  try {
    const [enResponse, arResponse] = await Promise.all([
      fetch('/locales/en.json'),
      fetch('/locales/ar.json')
    ]);
    
    const enTranslations = await enResponse.json();
    const arTranslations = await arResponse.json();
    
    // Add resources to the already initialized i18n instance
    i18n.addResourceBundle('en', 'translation', enTranslations, true, true);
    i18n.addResourceBundle('ar', 'translation', arTranslations, true, true);
    
    console.log('Translations loaded successfully');
  } catch (error) {
    console.error('Failed to load translations:', error);
  }
};

// Load translations after i18n is initialized
loadTranslations();

export default i18n;