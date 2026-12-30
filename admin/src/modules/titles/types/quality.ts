export type Quality = "480p" | "720p" | "1080p";

export type QualityState = "ready" | "converting" | "waiting" | "failed";

export type QualityMark = Readonly<{ quality: Quality; state: QualityState }>;
