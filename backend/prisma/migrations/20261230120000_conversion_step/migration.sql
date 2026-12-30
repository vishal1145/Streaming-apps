CREATE TYPE "ConversionStep" AS ENUM ('UPLOAD', 'CHECK', 'MAKE_480P', 'MAKE_720P', 'MAKE_1080P', 'MAKE_2160P', 'READY');

ALTER TABLE "transcode_jobs" ALTER COLUMN "current_step" DROP DEFAULT;

ALTER TABLE "transcode_jobs" ALTER COLUMN "current_step" TYPE "ConversionStep" USING (
  CASE lower("current_step")
    WHEN 'check' THEN 'CHECK'
    WHEN '480p' THEN 'MAKE_480P'
    WHEN '720p' THEN 'MAKE_720P'
    WHEN '1080p' THEN 'MAKE_1080P'
    WHEN '2160p' THEN 'MAKE_2160P'
    WHEN 'ready' THEN 'READY'
    ELSE 'UPLOAD'
  END
)::"ConversionStep";

ALTER TABLE "transcode_jobs" ALTER COLUMN "current_step" SET DEFAULT 'UPLOAD';
