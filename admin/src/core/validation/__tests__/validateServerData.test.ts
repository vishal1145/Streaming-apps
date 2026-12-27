import { describe, expect, it } from "vitest";
import * as zod from "zod";
import { AppError } from "@/core/error";
import { validateServerData } from "../validateServerData";

const TITLE_SCHEMA = zod.object({ id: zod.string(), name: zod.string() });

describe("validateServerData", () => {
  it("returns the data when it matches the schema", () => {
    expect(validateServerData(TITLE_SCHEMA, { id: "1", name: "Tea Hill" })).toEqual({ id: "1", name: "Tea Hill" });
  });

  it("throws an invalid-reply error when the server sends a different shape", () => {
    expect(() => validateServerData(TITLE_SCHEMA, { id: 1 })).toThrow(AppError);
  });
});
