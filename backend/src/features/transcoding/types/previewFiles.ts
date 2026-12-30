export type SeekFrames = Readonly<{
  folderPath: string;
  secondsBetween: number;
  frameCount: number;
  frameWidth: number;
  frameHeight: number;
  framesPerRow: number;
  framesPerSheet: number;
}>;

export type ConvertedVideo = Readonly<{ videoId: string; playlistPath: string; durationSeconds: number }>;
