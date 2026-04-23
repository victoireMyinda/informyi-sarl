import { useMemo, useState } from "react";
import { LanguageCode } from "@/types";
import { translations } from "@/utils/helpers";

const LANGUAGE_STORAGE_KEY = "informyi-language";

const getInitialLanguage = (): LanguageCode => {
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return stored === "en" ? "en" : "fr";
};

export const useLanguage = () => {
  const [language, setLanguage] = useState<LanguageCode>(getInitialLanguage);

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => {
      const nextLanguage: LanguageCode = currentLanguage === "fr" ? "en" : "fr";
      localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
      return nextLanguage;
    });
  };

  const dictionary = useMemo(() => translations[language], [language]);

  return { language, dictionary, toggleLanguage };
};
