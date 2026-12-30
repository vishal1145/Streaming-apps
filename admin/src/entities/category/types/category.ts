import type { DataOf } from "@/core/http";

export type Category = DataOf<"/admin/categories">[number];
