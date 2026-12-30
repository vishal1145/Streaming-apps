import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { answerWithSampleApi } from "@test/sampleApi";
import { renderWithProviders } from "@test/renderWithProviders";
import { useLocation } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { useSessionStore } from "@/core/auth";
import { JumpSearch } from "../JumpSearch";

function CurrentPath() {
  return <p>at {useLocation().pathname}</p>;
}

function renderSearch() {
  renderWithProviders(
    <>
      <JumpSearch />
      <CurrentPath />
    </>,
  );
}

describe("JumpSearch", () => {
  beforeEach(() => {
    answerWithSampleApi();
    useSessionStore.getState().establish({ id: "1", email: "asha@kissa.test", displayName: "Asha Rao", role: "ADMIN" });
  });

  it("opens with the slash key and jumps to a title", async () => {
    renderSearch();
    await userEvent.keyboard("/monsoon");
    await userEvent.click(await screen.findByRole("button", { name: /Monsoon Express/ }));

    expect(screen.getByText("at /titles/monsoon-express")).toBeInTheDocument();
  });

  it("does not offer pages the role cannot open", async () => {
    renderSearch();
    await userEvent.keyboard("/settings");

    expect(await screen.findByText("Nothing matches “settings”.")).toBeInTheDocument();
  });
});
