import { useTranslation } from "react-i18next";

// The language itself is set once, in I18nWrapper
export const useLanguageSync = () => {
  const { i18n } = useTranslation();

  return { t: i18n.t, currentLanguage: i18n.language };
};
