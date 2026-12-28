import { screen } from "@testing-library/react";
import { leaveRequestsUnanswered } from "@/test/fakeServer";
import { renderAsGuest, renderAsViewer, renderWhileChecking } from "@/test/renderWithSession";
import { HomeIntro } from "../components/HomeIntro";

describe("HomeIntro", () => {
  it("shows neither greeting while the session is still being checked", () => {
    leaveRequestsUnanswered();
    renderWhileChecking(<HomeIntro />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("invites a visitor to sign up", () => {
    renderAsGuest(<HomeIntro />);

    expect(screen.getByRole("heading")).toHaveTextContent("Original stories, free to watch");
    expect(screen.getByRole("link", { name: "Sign up free" })).toHaveAttribute("href", "/sign-in");
  });

  it("greets a signed-in viewer by name", () => {
    renderAsViewer(<HomeIntro />);

    expect(screen.getByRole("heading")).toHaveTextContent("Welcome back, Chandan Kumar");
    expect(screen.getByRole("link", { name: "Open My list" })).toHaveAttribute("href", "/my-list");
  });
});
