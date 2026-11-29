import { useCallback } from "react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import translations from "../i18n/translations.js";

/**
 * Returns a `t(key)` function that looks up the given dot-notation key
 * in the current language dictionary, falling back to English.
 *
 * Usage:
 *   const { t } = useTranslation();
 *   t("nav.dashboard")  // → "Dashboard" or "ڈیش بورڈ" depending on language
 */
export function useTranslation() {
  const { language } = useLanguage();

  const t = useCallback(
    (key) => {
      const dict = translations[language] || translations.en;
      return dict[key] ?? translations.en[key] ?? key;
    },
    [language]
  );

  return { t, language };
}
