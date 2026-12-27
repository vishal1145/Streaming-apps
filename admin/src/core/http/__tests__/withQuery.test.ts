import { describe, expect, it } from "vitest";
import { withQuery } from "../withQuery";

describe("withQuery", () => {
  it("adds only the filters that have a value", () => {
    expect(withQuery("/titles", { page: 2, status: "live", search: "", owner: undefined, kind: null })).toBe(
      "/titles?page=2&status=live",
    );
  });

  it("leaves the path alone when there is nothing to add", () => {
    expect(withQuery("/titles", {})).toBe("/titles");
  });

  it("escapes what a person typed", () => {
    expect(withQuery("/titles", { search: "tea & hill?" })).toBe("/titles?search=tea+%26+hill%3F");
  });
});
