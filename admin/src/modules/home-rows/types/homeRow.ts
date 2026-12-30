import type { DataOf } from "@/core/http";

export type HomeRow = DataOf<"/admin/home-rows">[number];
