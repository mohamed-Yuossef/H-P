import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Initialize i18n with Arabic only
i18n
  .use(initReactI18next)
  .init({
    resources: {
      ar: {
        translation: {}
      }
    },
    lng: 'ar',
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

// Load Arabic translations only
const loadTranslations = async () => {
  try {
    const arResponse = await fetch('/locales/ar.json');
    const arTranslations = await arResponse.json();
    
    // Add Arabic resources to the initialized i18n instance
    i18n.addResourceBundle('ar', 'translation', arTranslations, true, true);
    
    console.log('Arabic translations loaded successfully');
  } catch (error) {
    console.error('Failed to load Arabic translations:', error);
  }
};

// Load translations after i18n is initialized
loadTranslations();

export default i18n;