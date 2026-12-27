import type * as zod from "zod";
import { InvalidServerDataError } from "@/core/error-handling/InvalidServerDataError";

export function validateServerData<Schema extends zod.ZodType>(schema: Schema, data: unknown): zod.output<Schema> {
  const parsed = schema.safeParse(data);
  if (parsed.success) return parsed.data;
  throw new InvalidServerDataError(parsed.error.issues);
}
