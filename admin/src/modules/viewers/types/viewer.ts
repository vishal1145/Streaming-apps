import type { PageOf } from "@/core/http";

export type ViewerPage = PageOf<"/admin/viewers">;

export type Viewer = ViewerPage["data"][number];

export type ViewerSearch = Readonly<{ search: string; page: number }>;
