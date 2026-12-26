import English from "../locales/English.json";
import Ukrainian from "../locales/Ukrainian.json";
import French from "../locales/French.json";
import German from "../locales/German.json";

export const resources = {
    English: { translation: English },
    Ukrainian: { translation: Ukrainian },
    French: { translation: French },
    German: { translation: German },
};

export type Locale = keyof typeof resources;

export const locales = Object.keys(resources) as Locale[];

// Ignores letter case: an old version of the site saved "ukrainian", not "Ukrainian"
export const findLocale = (value: string): Locale | undefined =>
    locales.find((locale) => locale.toLowerCase() === value.toLowerCase());
