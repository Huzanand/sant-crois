import { act, render, screen } from "@testing-library/react";
import I18nWrapper from "./i18nWrapper";
import i18n from "./i18n";
import { StoreProvider, useOwnStore } from "@/store/storeProvider";
import { useLanguageSync } from "@/utils/useLanguage";

let selectLanguage: (field: string, value: string) => void;

const Text = () => {
    const { t } = useLanguageSync();
    selectLanguage = useOwnStore((state) => state.onSelectChange);
    return <p>{t("PrivacyPolicy")}</p>;
};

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
});
