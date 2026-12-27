import * as zod from "zod";
import { DEFAULT_PAGE_SIZE, FIRST_PAGE, LARGEST_PAGE_SIZE } from "@/shared/constants";

const _LONGEST_ID = 64;

export const HEALTH_REPLY_SCHEMA = zod.object({
  status: zod.literal("ok"),
  uptimeSeconds: zod.number().int().nonnegative(),
});

export const ERROR_REPLY_SCHEMA = zod.object({
  code: zod.string(),
  kind: zod.enum([
    "validation",
    "authentication",
    "authorization",
    "notFound",
    "conflict",
    "rateLimit",
    "unavailable",
    "internal",
  ]),
  message: zod.string(),
  details: zod.unknown().optional(),
  requestId: zod.string(),
});

export const ID_PARAMS_SCHEMA = zod.object({ id: zod.string().min(1).max(_LONGEST_ID) });

export const PAGE_QUERY_SCHEMA = zod.object({
  page: zod.coerce.number().int().min(FIRST_PAGE).default(FIRST_PAGE),
  pageSize: zod.coerce.number().int().min(1).max(LARGEST_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
});

export function pageReplySchema<ItemSchema extends zod.ZodType>(itemSchema: ItemSchema) {
  return zod.object({
    items: zod.array(itemSchema),
    page: zod.number().int(),
    pageSize: zod.number().int(),
    totalItems: zod.number().int(),
    totalPages: zod.number().int(),
  });
}
