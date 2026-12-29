export type WatchedTitle = Readonly<{
  titleId: string;
  name: string;
  artworkUrl: string;
  count: number;
}>;

export type RecentChange = Readonly<{ id: string; adminName: string; action: string; subject: string; at: string }>;

export type TodaySummary = Readonly<{
  viewsPerHour: readonly number[];
  viewsChangePercent: number;
  watchHours: number;
  plannedWatchHours: number;
  usedTerabytes: number;
  totalTerabytes: number;
  failedJobCount: number;
  reportedCommentCount: number;
  draftCount: number;
  topTitles: readonly WatchedTitle[];
  recentChanges: readonly RecentChange[];
}>;
