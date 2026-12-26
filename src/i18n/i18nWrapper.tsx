"use client";

import { I18nextProvider } from "react-i18next";
import { createI18n } from "./i18n";
import { saveLanguageCookie } from "./languageCookie";
import { useEffect, useState } from "react";
import { useOwnStore } from "@/store/storeProvider";

export default function I18nWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const selectedInterfaceLanguage = useOwnStore(
        (state) => state.selectedInterfaceLanguage
    );
    const [i18n] = useState(() => createI18n(selectedInterfaceLanguage));

    useEffect(() => {
        saveLanguageCookie(selectedInterfaceLanguage);
        if (i18n.language !== selectedInterfaceLanguage) {
            i18n.changeLanguage(selectedInterfaceLanguage);
        }
    }, [i18n, selectedInterfaceLanguage]);

    return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
