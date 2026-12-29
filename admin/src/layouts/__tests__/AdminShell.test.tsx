import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@test/renderWithProviders";
import { beforeEach, describe, expect, it } from "vitest";
import { useSessionStore } from "@/core/auth";
import type { AdminModule } from "@/core/navigation";
import { AdminShell } from "../AdminShell";

function Icon() {
  return null;
}

const MODULES: AdminModule[] = [
  { name: "dashboard", routes: [], navigation: [{ label: "Today", path: "/", icon: Icon, group: "overview" }] },
  { name: "comments", routes: [], navigation: [{ label: "Comments", path: "/comments", icon: Icon, group: "people" }] },
  {
    name: "admins",
    routes: [],
    capability: "manageAdmins",
    navigation: [{ label: "Admins", path: "/admins", icon: Icon, group: "studio" }],
  },
];
const SLOTS = {
  search: <input aria-label="Jump" />,
  statusBar: <p>Nothing is converting</p>,
  badges: { "/comments": 3 },
};
const ADMIN = { id: "1", email: "asha@kissa.test", displayName: "Asha Rao", role: "ADMIN" as const };

function renderShell() {
  renderWithProviders(<AdminShell adminModules={MODULES} slots={SLOTS} />);
  return within(screen.getByRole("navigation", { name: "Main" }));
}

describe("AdminShell", () => {
  beforeEach(() => useSessionStore.getState().establish(ADMIN));

  it("lists only the areas the signed-in role may open", () => {
    const dock = renderShell();

    expect(dock.getByRole("link", { name: "Today" })).toBeInTheDocument();
    expect(dock.queryByRole("link", { name: "Admins" })).not.toBeInTheDocument();
  });

  it("shows how many comments are waiting", () => {
    expect(within(renderShell().getByRole("link", { name: "Comments" })).getByText("3")).toBeInTheDocument();
  });

  it("shows the search and what is converting", () => {
    renderShell();

    expect(screen.getByRole("textbox", { name: "Jump" })).toBeInTheDocument();
    expect(screen.getByText("Nothing is converting")).toBeInTheDocument();
  });

  it("opens the account menu and closes it with Escape", async () => {
    renderShell();
    await userEvent.click(screen.getByRole("button", { name: "Account of Asha Rao" }));
    expect(screen.getByRole("button", { name: "Sign out" })).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("button", { name: "Sign out" })).not.toBeInTheDocument();
  });

  it("switches between white and dark", async () => {
    renderShell();
    await userEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

    expect(document.documentElement).toHaveClass("dark");
  });
});
