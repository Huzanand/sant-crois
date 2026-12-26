import { useEffect } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorPage from "./error";
import I18nWrapper from "@/i18n/i18nWrapper";
import { initialState } from "@/store/store";
import { StoreProvider, useOwnStore } from "@/store/storeProvider";
import { ILesson, IStore } from "@/models";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace: jest.fn() }),
  usePathname: () => "/",
}));

const answer = { taskId: "task-1", questions: [] };
let store: IStore;

const State = () => {
  store = useOwnStore((state) => state);
  return null;
};

const Prepare = () => {
  const setVirtualRoom = useOwnStore((state) => state.setVirtualRoom);
  const setUserAnswers = useOwnStore((state) => state.setUserAnswers);
  useEffect(() => {
    setVirtualRoom({ exerciseWithUserResultDto: {} as ILesson } as never);
    setUserAnswers(answer);
  }, [setVirtualRoom, setUserAnswers]);
  return null;
};

it("removes the loaded data, keeps the answers and tries again", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  const reset = jest.fn();
  render(
    <StoreProvider>
      <I18nWrapper>
        <State />
        <Prepare />
        <ErrorPage error={new Error("crash")} reset={reset} />
      </I18nWrapper>
    </StoreProvider>,
  );
  expect(store.virtualRoom).not.toBeNull();

  await userEvent.click(screen.getByRole("button", { name: "Try again" }));

  expect(reset).toHaveBeenCalledTimes(1);
  expect(store.virtualRoom).toBe(initialState.virtualRoom);
  expect(store.userAnswers).toEqual([answer]);
});
