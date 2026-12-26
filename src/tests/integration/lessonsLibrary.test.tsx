import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { StoreProvider } from "@/store/storeProvider";
import { getAllLessons, getAllFilters } from "@/api/api";
import { interceptorsStore } from "@/store/interceptorsStore";
import { useSearchParams } from "next/navigation";

jest.mock("@/api/api", () => ({
  getAllLessons: jest.fn(),
  getAllFilters: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
  useRouter: () => ({
    replace: jest.fn(),
  }),
  usePathname: () => "/",
}));

jest.mock("@/utils/useMobile", () => ({
  useMobile: () => false,
}));

jest.mock("@/utils/useWindowWidth", () => ({
  useWindowWidth: () => 1980,
}));

jest.mock("@/utils/useLanguage", () => ({
  useLanguageSync: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock("@/utils/useTranslatedOptions", () => ({
  __esModule: true,
  default: (options: string[]) => options,
}));

jest.mock("@/utils/useFilterParam", () => ({
  useFilterParam: (key: string) => ({
    selectedValue: key === "sort" ? "rating" : "all",
    updateParam: jest.fn(),
  }),
}));

const lessonsResponse = {
  metaData: {
    totalCount: 2,
    offset: 0,
  },
  lessons: [
    {
      id: "lesson-1",
      header: "Present Simple",
      cover: "",
      primaryTopics: ["Grammar"],
      secondaryTopics: ["Verbs"],
      learningLanguage: "english",
      languageLevel: "A1",
      acceptance: 95,
      rating: 4.8,
      views: 120,
      targetAgeGroup: "Adult",
    },
    {
      id: "lesson-2",
      header: "Basic Vocabulary",
      cover: "",
      primaryTopics: ["Vocabulary"],
      secondaryTopics: ["Words"],
      learningLanguage: "english",
      languageLevel: "A1",
      acceptance: 90,
      rating: 4.5,
      views: 80,
      targetAgeGroup: "Adult",
    },
  ],
};

describe("Lesson Library integration", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };

    window.scrollTo = jest.fn();

    // api.ts is mocked, so its interceptors never reset `loading`.
    interceptorsStore.setState({ loading: false, error: false });

    (useSearchParams as jest.Mock).mockReturnValue({
      toString: () => "",
      get: () => null,
    });

    (getAllFilters as jest.Mock).mockResolvedValue({
      primaryTopics: ["Grammar", "Vocabulary"],
      secondaryTopics: ["Verbs"],
      tags: ["A1", "Beginner"],
      targetAgeGroups: ["Adult", "Teen"],
      learningLanguages: ["English", "French"],
    });

    (getAllLessons as jest.Mock).mockResolvedValue(lessonsResponse);
  });

  const renderHome = () =>
    render(
      <StoreProvider>
        <Home />
      </StoreProvider>,
    );

  it("loads Lesson Library and renders lessons and filters", async () => {
    renderHome();

    const links = await screen.findAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      expect.arrayContaining(["/lesson/lesson-1", "/lesson/lesson-2"]),
    );
    expect(screen.getAllByText("Present Simple")).toHaveLength(2);
    expect(screen.getAllByText("Basic Vocabulary")).toHaveLength(2);

    expect(screen.getByText("filters")).toBeInTheDocument();
    expect(screen.getByText("selectedSorting.rating")).toBeInTheDocument();

    expect(getAllFilters).toHaveBeenCalledTimes(1);
    expect(getAllLessons).toHaveBeenCalledWith(
      expect.objectContaining({
        size: 12,
        offset: 0,
        selectedLanguageLevel: "All",
        selectedLearningLanguage: "english",
        params: "",
      }),
    );
  });

  it("renders a lesson with empty topic lists (C-3)", async () => {
    (getAllLessons as jest.Mock).mockResolvedValue({
      ...lessonsResponse,
      lessons: lessonsResponse.lessons.map((lesson) => ({
        ...lesson,
        primaryTopics: [],
        secondaryTopics: [],
      })),
    });

    renderHome();

    expect(await screen.findAllByText("Present Simple")).toHaveLength(2);
    expect(screen.queryByText("secondary themes:")).not.toBeInTheDocument();
  });
});
