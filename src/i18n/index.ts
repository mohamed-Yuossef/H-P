import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {}
  },
  ar: {
    translation: {}
  }
};

// Function to load translation files
const loadTranslations = async () => {
  try {
    const [enResponse, arResponse] = await Promise.all([
      fetch('/locales/en.json'),
      fetch('/locales/ar.json')
    ]);
    
    resources.en.translation = await enResponse.json();
    resources.ar.translation = await arResponse.json();
    
    return resources;
  } catch (error) {
    console.error('Failed to load translations:', error);
    return resources;
  }
};

const initI18n = async () => {
  const loadedResources = await loadTranslations();
  
  i18n
    .use(initReactI18next)
    .init({
      resources: loadedResources,
      lng: localStorage.getItem('language') || 'en',
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false
      },
      react: {
        useSuspense: false
      }
    });

  return i18n;
};

// Initialize and export
initI18n();

export default i18n;