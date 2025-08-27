import React, { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('language') || i18n.language || 'en';
  });
  const [isRTL, setIsRTL] = useState(language === 'ar');

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    
    // Check if i18n is ready before calling changeLanguage
    if (i18n && i18n.changeLanguage) {
      i18n.changeLanguage(lang);
    }
    
    localStorage.setItem('language', lang);
    setIsRTL(lang === 'ar');
    
    // Update document direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    // Set initial document direction
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Initialize i18n language if different and i18n is ready
    if (i18n && i18n.changeLanguage && i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, []); // Empty dependency array to run only once

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};