import type * as zod from "zod";
import type { SCENE_SCHEMA } from "../schemas/titleSchemas";

export type SceneInput = zod.input<typeof SCENE_SCHEMA>;

export type SceneForm = zod.output<typeof SCENE_SCHEMA>;
