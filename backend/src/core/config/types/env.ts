import type * as zod from "zod";
import type { ENV_SCHEMA } from "../envSchema";

export type Env = zod.infer<typeof ENV_SCHEMA>;

export type EnvSource = Readonly<Record<string, string | undefined>>;
