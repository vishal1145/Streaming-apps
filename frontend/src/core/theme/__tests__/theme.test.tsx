import { fireEvent, render, screen } from "@testing-library/react";
import { APPLY_SAVED_THEME_SCRIPT } from "../savedTheme";
import { ThemeToggle } from "../ThemeToggle";

function runSavedThemeScript() {
  new Function(APPLY_SAVED_THEME_SCRIPT)();
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.className = "";
});

describe("theme", () => {
  it("applies a saved white theme before any component renders", () => {
    window.localStorage.setItem("kissa:theme", "white");
    runSavedThemeScript();

    expect(document.documentElement).toHaveClass("light");
  });

  it("stays dark when nothing was saved", () => {
    runSavedThemeScript();

    expect(document.documentElement).not.toHaveClass("light");
  });

  it("switches at once, remembers the choice, and names the next switch", () => {
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("button", { name: "Switch to the white theme" }));

    expect(document.documentElement).toHaveClass("light");
    expect(window.localStorage.getItem("kissa:theme")).toBe("white");
    expect(screen.getByRole("button", { name: "Switch to the dark theme" })).toBeInTheDocument();
  });
});
