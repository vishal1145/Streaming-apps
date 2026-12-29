export type UploadStep = 0 | 1 | 2 | 3 | 4 | 5;

export type Upload = Readonly<{
  id: string;
  fileName: string;
  sizeBytes: number;
  titleName: string;
  artworkUrl: string;
  step: UploadStep;
  stepPercent: number;
  isPaused: boolean;
  problem: string | null;
  finishedAt: string | null;
}>;
