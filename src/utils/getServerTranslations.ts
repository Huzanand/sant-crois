import { createI18n } from "@/i18n/i18n";

type TranslationOptions = Record<string, string | number | boolean | undefined>;

export async function getServerTranslation(locale: string) {
    const instance = createI18n(locale);

    return (key: string, options?: TranslationOptions) =>
        instance.t(key, options);
}
