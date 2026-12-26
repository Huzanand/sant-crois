import { createInstance } from "i18next";
import { resources } from "./resources";

// A new instance per call: on the server, one shared instance would mix the languages of different users
export const createI18n = (language: string) => {
    const instance = createInstance();

    // initAsync: false makes the translations ready at once, so the first render already has them
    instance.init({
        resources,
        lng: language,
        fallbackLng: "English",
        initAsync: false,
        interpolation: { escapeValue: false },
        react: { useSuspense: false },
    });

    return instance;
};
