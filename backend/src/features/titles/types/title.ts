import type * as zod from "zod";
import type { NEW_TITLE_SCHEMA, TITLE_CHANGE_SCHEMA } from "../titleSchemas";

export type NewTitle = zod.output<typeof NEW_TITLE_SCHEMA>;

export type TitleChange = zod.output<typeof TITLE_CHANGE_SCHEMA>;

export type EditorialStatus = "PUBLISHED" | "DRAFT" | "CONVERTING" | "FAILED" | "ARCHIVED";

export type ArtworkKind = "poster" | "backdrop";
