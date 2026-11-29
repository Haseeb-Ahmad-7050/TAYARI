import { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import translations from "../i18n/translations.js";
import { loadState, saveState } from "../utils/storage.js";

const SUPPORTED_LANGUAGES = ["en", "ur", "ur-Latn"];
const STORAGE_KEY = "language";

const translate = (lang, key) => {
  const dict = translations[lang] || translations.en;
  return dict[key] ?? translations.en[key] ?? key;
};

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: (key) => translate("en", key),
});

LanguageContext.displayName = "LanguageContext";

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageRaw] = useState(
    () => loadState(STORAGE_KEY, "en")
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
    }
  }, [language]);

  const setLanguage = useCallback((lang) => {
    if (SUPPORTED_LANGUAGES.includes(lang)) {
      setLanguageRaw(lang);
      saveState(STORAGE_KEY, lang);
    }
  }, []);

  const t = useCallback((key) => translate(language, key), [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
