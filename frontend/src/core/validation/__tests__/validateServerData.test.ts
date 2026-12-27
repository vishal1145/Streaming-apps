import * as zod from "zod";
import { InvalidServerDataError } from "@/core/error-handling";
import { validateServerData } from "../validateServerData";

const VIDEO_SCHEMA = zod.object({ id: zod.string(), title: zod.string() });

describe("validateServerData", () => {
  it("returns the data when it matches the schema", () => {
    expect(validateServerData(VIDEO_SCHEMA, { id: "1", title: "Tea Hill" })).toEqual({ id: "1", title: "Tea Hill" });
  });

  it("throws when the server sends a different shape", () => {
    expect(() => validateServerData(VIDEO_SCHEMA, { id: 1 })).toThrow(InvalidServerDataError);
  });
});
