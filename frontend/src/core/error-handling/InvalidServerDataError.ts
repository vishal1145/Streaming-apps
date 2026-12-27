import type * as zod from "zod";

export class InvalidServerDataError extends Error {
  readonly issues: zod.ZodError["issues"];

  constructor(issues: zod.ZodError["issues"]) {
    super("The server sent data in a shape this app does not expect.");
    this.name = "InvalidServerDataError";
    this.issues = issues;
  }
}
