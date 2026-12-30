import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { answerWithSampleApi } from "@test/sampleApi";
import { renderWithProviders } from "@test/renderWithProviders";
import { beforeEach, describe, expect, it } from "vitest";
import { CategoriesPage } from "../pages/CategoriesPage";

describe("CategoriesPage", () => {
  beforeEach(answerWithSampleApi);

  it("adds an empty category and deletes it again", async () => {
    renderWithProviders(<CategoriesPage />);
    await userEvent.type(await screen.findByRole("textbox", { name: "New category" }), "Documentary");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    await userEvent.click(await screen.findByRole("button", { name: "Delete Documentary" }));

    await waitFor(() => expect(screen.queryByText("Documentary")).not.toBeInTheDocument());
  });

  it("refuses a name that is already taken", async () => {
    renderWithProviders(<CategoriesPage />);
    await userEvent.type(await screen.findByRole("textbox", { name: "New category" }), "mystery");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(await screen.findByText("mystery is already there.")).toBeInTheDocument();
  });

  it("keeps a category that still has titles", async () => {
    renderWithProviders(<CategoriesPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Delete Mystery" }));

    expect(screen.getByRole("button", { name: "Delete Mystery" })).toBeInTheDocument();
  });
});
