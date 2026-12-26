import { getServerTranslation } from "./getServerTranslations";

describe("getServerTranslation", () => {
    it("does not mix languages of parallel requests (H-4)", async () => {
        const [en, fr, de] = await Promise.all(
            ["English", "French", "German"].map(getServerTranslation),
        );

        expect(en("PrivacyPolicy")).toBe("Privacy policy");
        expect(fr("PrivacyPolicy")).toBe("Politique de confidentialité");
        expect(de("PrivacyPolicy")).toBe("Datenschutzrichtlinie");
    });
});
