import type * as zod from "zod";
import { AppError } from "@/core/error-handling/AppError";
import { MESSAGE_BY_KIND } from "@/core/error-handling/errorCatalog";

export function validateServerData<Schema extends zod.ZodType>(schema: Schema, data: unknown): zod.output<Schema> {
  const parsed = schema.safeParse(data);
  if (parsed.success) return parsed.data;
  throw new AppError("invalidReply", MESSAGE_BY_KIND.invalidReply, undefined, parsed.error.issues);
}
