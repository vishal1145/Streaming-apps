import type * as zod from "zod";
import type { NEW_CATEGORY_SCHEMA } from "../schemas/categorySchemas";

export type NewCategoryForm = zod.infer<typeof NEW_CATEGORY_SCHEMA>;

export type NewCategoryProps = Readonly<{ takenNames: readonly string[]; onAdd: (name: string) => void }>;
