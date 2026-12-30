import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { answerWithSampleApi } from "@test/sampleApi";
import { renderWithProviders } from "@test/renderWithProviders";
import { Route, Routes } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { useSessionStore } from "@/core/auth";
import { TitlePage } from "../pages/TitlePage";

function openTitle(titleId: string) {
  renderWithProviders(
    <Routes>
      <Route path="/titles/:titleId" element={<TitlePage />} />
      <Route path="/titles" element={<p>All titles</p>} />
    </Routes>,
    `/titles/${titleId}`,
  );
}

describe("TitlePage", () => {
  beforeEach(() => {
    answerWithSampleApi();
    useSessionStore.getState().establish({ id: "1", email: "asha@kissa.test", displayName: "Asha Rao", role: "ADMIN" });
  });

  it("takes a live title down and puts it back", async () => {
    openTitle("monsoon-express");
    await userEvent.click(await screen.findByRole("button", { name: "Take down" }));
    await userEvent.click(await screen.findByRole("button", { name: "Publish" }));

    expect(await screen.findByRole("button", { name: "Take down" })).toBeInTheDocument();
  });

  it("asks for a name before saving the details", async () => {
    openTitle("monsoon-express");
    await userEvent.click(await screen.findByRole("button", { name: "Details" }));
    await userEvent.clear(screen.getByRole("textbox", { name: "Name" }));
    await userEvent.click(screen.getByRole("button", { name: "Save details" }));

    expect(await screen.findByText("Give the title a name first.")).toBeInTheDocument();
  });

  it("hides deleting from an ordinary admin", async () => {
    openTitle("monsoon-express");
    await screen.findByRole("button", { name: "Take down" });

    expect(screen.queryByRole("button", { name: "Delete" })).not.toBeInTheDocument();
  });

  it("goes back to all titles when the title does not exist", async () => {
    openTitle("no-such-title");

    await waitFor(() => expect(screen.getByText("All titles")).toBeInTheDocument());
  });
});
