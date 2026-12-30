import type * as zod from "zod";
import type { SITE_SETTINGS_SCHEMA } from "../settingsSchemas";

export type SiteSettings = zod.output<typeof SITE_SETTINGS_SCHEMA>;
