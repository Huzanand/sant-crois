import { createInstance } from "i18next";
import { findLocale, resources } from "@/i18n/resources";

type TranslationOptions = Record<string, string | number | boolean | undefined>;

export async function getServerTranslation(locale: string) {
    // A separate instance per call: a shared one mixes languages of parallel requests
    const instance = createInstance();

    await instance.init({
        resources,
        lng: findLocale(locale),
        fallbackLng: "English",
        interpolation: { escapeValue: false },
    });

    return (key: string, options?: TranslationOptions) =>
        instance.t(key, options);
}
