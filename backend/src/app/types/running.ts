export type RunningPart = Readonly<{ finish: () => Promise<void>; stopNow: () => Promise<void> }>;
