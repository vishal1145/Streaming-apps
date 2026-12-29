import type { RecentChange, TodaySummary, WatchedTitle } from "./dashboard";

export type SummaryProps = Readonly<{ summary: TodaySummary }>;

export type WatchingNowProps = Readonly<{ titles: readonly WatchedTitle[] }>;

export type RecentChangesProps = Readonly<{ changes: readonly RecentChange[] }>;

export type MonthFigureProps = Readonly<{ label: string; figure: string; note: string; percent: number; hint: string }>;
