export type Period = Readonly<{ from: Date; to: Date }>;

export type PeriodTotals = Readonly<{ views: number; watchedSeconds: number; people: number }>;

export type BucketCount = Readonly<{ bucket: number; views: number }>;

export type WatchedTitle = Readonly<{ titleId: string; name: string; backdropPath: string | null; count: number }>;

export type NamedCount = Readonly<{ name: string | null; count: number }>;
