import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "./resources";

if (typeof window !== "undefined" && !i18n.isInitialized) {
    i18n.use(initReactI18next).init({
        resources,
        lng: "English",
        fallbackLng: "English",
        interpolation: { escapeValue: false },
        react: { useSuspense: false },
    });
}

export default i18n;
