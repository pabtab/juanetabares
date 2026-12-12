import React, { createContext, useContext } from "react";
import { useRouter } from "next/router";
import {
  translations,
  Language,
  Translations,
  DEFAULT_LANGUAGE,
  toLanguage,
} from "../i18n/translations";

interface LanguageContextType {
  lang: Language;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: DEFAULT_LANGUAGE,
  t: translations[DEFAULT_LANGUAGE],
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const lang = toLanguage(useRouter().locale);

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
