import { findLocale, Locale } from "./resources";

// The server can't read localStorage, so the chosen interface language is also in a cookie
export const LANGUAGE_COOKIE = "interfaceLanguage";

// The value comes from the visitor's browser: anything unknown becomes English
export const parseLanguage = (value: string | undefined): Locale =>
    findLocale(value ?? "") ?? "English";

export const saveLanguageCookie = (language: string) => {
    const year = 60 * 60 * 24 * 365;
    document.cookie = `${LANGUAGE_COOKIE}=${encodeURIComponent(language)}; path=/; max-age=${year}; samesite=lax`;
};
