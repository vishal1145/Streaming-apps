import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { answerWithSampleApi } from "@test/sampleApi";
import { renderWithProviders } from "@test/renderWithProviders";
import { beforeEach, describe, expect, it } from "vitest";
import { CommentsPage } from "../pages/CommentsPage";

describe("CommentsPage", () => {
  beforeEach(answerWithSampleApi);

  it("hides the comment in front with the H key and moves on", async () => {
    renderWithProviders(<CommentsPage />);
    await screen.findByText("1 of 3", { exact: false });
    await userEvent.keyboard("h");

    expect(await screen.findByText("1 of 2", { exact: false })).toBeInTheDocument();
  });

  it("goes to the next comment with the J key", async () => {
    renderWithProviders(<CommentsPage />);
    await screen.findByText("1 of 3", { exact: false });
    await userEvent.keyboard("j");

    await waitFor(() => expect(screen.getByText("2 of 3", { exact: false })).toBeInTheDocument());
  });
});
