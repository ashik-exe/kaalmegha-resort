import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'bn' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (bnText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      // Only respect saved preference if user explicitly changed it
      const explicit = localStorage.getItem('kaalmegha_lang_explicit');
      if (explicit === 'true') {
        const saved = localStorage.getItem('kaalmegha_language');
        if (saved === 'en' || saved === 'bn') {
          return saved;
        }
      }
    } catch {
      // ignore storage errors
    }
    // Default must always be Bengali (বাংলা) on fresh visit and old saved English default
    return 'bn';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('kaalmegha_lang_explicit', 'true');
      localStorage.setItem('kaalmegha_language', lang);
      localStorage.setItem('language', lang);
      localStorage.setItem('lang', lang);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn');
  };

  const t = (bnText: string, enText: string): string => {
    return language === 'bn' ? bnText : enText;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
