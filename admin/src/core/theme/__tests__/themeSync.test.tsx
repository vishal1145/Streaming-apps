import { beforeEach, describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { THEME_STORAGE_KEY } from "../themeStorage";
import { useTheme } from "../useTheme";
import { useThemeSync } from "../useThemeSync";

function renderTheme() {
  return renderHook(() => {
    useThemeSync();
    return useTheme();
  });
}

describe("theme", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = "";
  });

  it("applies the saved theme on load", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");

    expect(renderTheme().result.current.theme).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
  });

  it("switches at once and remembers the choice", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    const { result } = renderTheme();
    act(() => result.current.toggle());

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("follows a change made in another tab, and ignores nonsense", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    const { result } = renderTheme();
    act(() => window.dispatchEvent(new StorageEvent("storage", { key: THEME_STORAGE_KEY, newValue: "dark" })));
    act(() => window.dispatchEvent(new StorageEvent("storage", { key: THEME_STORAGE_KEY, newValue: "purple" })));

    expect(result.current.theme).toBe("dark");
  });
});
