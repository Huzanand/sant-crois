import { act, render, screen } from "@testing-library/react";
import { parseLanguage } from "./languageCookie";
import I18nWrapper from "./i18nWrapper";
import type { i18n as I18n } from "i18next";
import { useTranslation } from "react-i18next";
import { StoreProvider, useOwnStore } from "@/store/storeProvider";
import { useLanguageSync } from "@/utils/useLanguage";

let i18n: I18n;
let selectLanguage: (field: string, value: string) => void;

const Text = () => {
    const { t } = useLanguageSync();
    i18n = useTranslation().i18n;
    selectLanguage = useOwnStore((state) => state.onSelectChange);
    return <p>{t("PrivacyPolicy")}</p>;
};

beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
});

it("changes the language once for all components (M-13)", async () => {
    render(
        <StoreProvider>
            <I18nWrapper>
                <Text />
                <Text />
                <Text />
            </I18nWrapper>
        </StoreProvider>,
    );
    expect(await screen.findAllByText("Privacy policy")).toHaveLength(3);

    const changeLanguage = jest.spyOn(i18n, "changeLanguage");
    await act(async () => selectLanguage("selectedInterfaceLanguage", "French"));

    expect(screen.getAllByText("Politique de confidentialité")).toHaveLength(3);
    expect(changeLanguage).toHaveBeenCalledTimes(1);
    expect(document.cookie).toContain("interfaceLanguage=French");
});

it("starts in the language from the cookie", () => {
    render(
        <StoreProvider language="German">
            <I18nWrapper>
                <Text />
            </I18nWrapper>
        </StoreProvider>,
    );
    expect(i18n.language).toBe("German");
});

it.each([
    ["French", "French"],
    ["ukrainian", "Ukrainian"],
    ["<script>", "English"],
    [undefined, "English"],
])("reads the cookie value %s as %s", (value, expected) => {
    expect(parseLanguage(value)).toBe(expected);
});

it("keeps a separate language for each provider", async () => {
    const page = (
        <StoreProvider>
            <I18nWrapper>
                <Text />
            </I18nWrapper>
        </StoreProvider>
    );
    render(page);
    const first = i18n;
    render(page);
    const second = i18n;

    await act(async () => {
        await second.changeLanguage("German");
    });
    expect(first).not.toBe(second);
    expect(first.language).toBe("English");
});
