import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { answerWithSampleApi } from "@test/sampleApi";
import { renderWithProviders } from "@test/renderWithProviders";
import { beforeEach, describe, expect, it } from "vitest";
import { SettingsPage } from "../pages/SettingsPage";

describe("SettingsPage", () => {
  beforeEach(answerWithSampleApi);

  it("offers to save only after something changed", async () => {
    renderWithProviders(<SettingsPage />);
    await userEvent.click(await screen.findByRole("switch", { name: /^4K/ }));
    await userEvent.click(await screen.findByRole("button", { name: "Save changes" }));

    await waitFor(() => expect(screen.queryByText("You have unsaved changes")).not.toBeInTheDocument());
    expect(screen.getByRole("switch", { name: /^4K/ })).toBeChecked();
  });

  it("keeps at least one way to sign in", async () => {
    renderWithProviders(<SettingsPage />);
    await userEvent.click(await screen.findByRole("switch", { name: /Google/ }));
    await userEvent.click(screen.getByRole("switch", { name: /emailed code/ }));
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));

    expect(await screen.findByText("Keep at least one way to sign in.")).toBeInTheDocument();
  });
});
