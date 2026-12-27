import { screen } from "@testing-library/react";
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
  { name: "dashboard", routes: [], navigation: [{ label: "Dashboard", path: "/", icon: Icon }] },
  {
    name: "admins",
    routes: [],
    capability: "manageAdmins",
    navigation: [{ label: "Admins", path: "/admins", icon: Icon }],
  },
];

const ADMIN = { id: "1", email: "asha@kissa.test", displayName: "Asha Rao", role: "ADMIN" as const };

describe("AdminShell", () => {
  beforeEach(() => useSessionStore.getState().establish(ADMIN));

  it("lists only the areas the signed-in role may open", () => {
    renderWithProviders(<AdminShell adminModules={MODULES} />);

    expect(screen.getByRole("link", { name: "Dashboard" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Admins" })).not.toBeInTheDocument();
  });

  it("shows who is signed in", () => {
    renderWithProviders(<AdminShell adminModules={MODULES} />);

    expect(screen.getByText("Asha Rao")).toBeInTheDocument();
    expect(screen.getByText("AR")).toBeInTheDocument();
  });

  it("remembers when the sidebar is pinned open", async () => {
    renderWithProviders(<AdminShell adminModules={MODULES} />);

    await userEvent.click(screen.getByRole("button", { name: "Keep sidebar open" }));

    expect(window.localStorage.getItem("kissa-admin:rail-pinned")).toBe("1");
  });

  it("switches between light and dark", async () => {
    renderWithProviders(<AdminShell adminModules={MODULES} />);

    await userEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

    expect(document.documentElement).toHaveClass("dark");
  });
});
