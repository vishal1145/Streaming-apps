import { describe, expect, it } from "vitest";
import { buildPage, pageWindow } from "../pagination";
import { slugify } from "../slugify";

describe("pagination", () => {
  it("skips the rows of the earlier pages", () => {
    expect(pageWindow({ page: 3, pageSize: 20 })).toEqual({ skip: 40, take: 20 });
  });

  it("counts the pages, and never fewer than one", () => {
    expect(buildPage(["a"], 41, { page: 1, pageSize: 20 }).totalPages).toBe(3);
    expect(buildPage([], 0, { page: 1, pageSize: 20 }).totalPages).toBe(1);
  });
});

describe("slugify", () => {
  it("turns a title into a web address part", () => {
    expect(slugify("  The Last Lighthouse!  ")).toBe("the-last-lighthouse");
    expect(slugify("Café Déjà Vu")).toBe("cafe-deja-vu");
  });

  it("keeps letters of other scripts", () => {
    expect(slugify("चाय की पहाड़ी")).not.toBe("");
  });
});
