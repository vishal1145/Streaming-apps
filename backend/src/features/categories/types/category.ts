import type * as zod from "zod";
import type { CATEGORIES_BODY_SCHEMA } from "../categorySchemas";

export type CategoryList = zod.output<typeof CATEGORIES_BODY_SCHEMA>["categories"];

export type StoredCategory = Readonly<{ id: string; name: string; slug: string; position: number }>;
