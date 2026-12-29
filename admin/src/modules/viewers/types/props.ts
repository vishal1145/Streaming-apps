import type { Viewer } from "./viewer";

export type ViewerTableProps = Readonly<{ viewers: readonly Viewer[] }>;

export type BlockButtonProps = Readonly<{ viewer: Viewer }>;
