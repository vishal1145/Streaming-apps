import type * as zod from "zod";
import type { HOME_ROW_LIST_SCHEMA } from "../homeRowSchemas";

export type HomeRowList = zod.output<typeof HOME_ROW_LIST_SCHEMA>;
