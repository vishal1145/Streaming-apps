import type * as zod from "zod";
import type { TITLES_QUERY_SCHEMA } from "../catalogSchemas";

export type TitlesQuery = zod.output<typeof TITLES_QUERY_SCHEMA>;
