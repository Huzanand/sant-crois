import { render, screen } from "@testing-library/react";
import Card from "./Card";

jest.mock("@/utils/useLanguage", () => ({
  useLanguageSync: () => ({ t: (key: string) => key }),
}));

describe("Card", () => {
  it("puts the dot after the last secondary topic", () => {
    render(
      <Card
        id="lesson-1"
        header="Present Simple"
        cover=""
        primaryTopics={["Grammar"]}
        secondaryTopics={["Verbs", "Words", "Tenses"]}
        learningLanguage="english"
        languageLevel="A1"
      />,
    );

    expect(screen.getByText("Verbs,")).toBeInTheDocument();
    expect(screen.getByText("Words,")).toBeInTheDocument();
    expect(screen.getByText("Tenses.")).toBeInTheDocument();
  });
});
