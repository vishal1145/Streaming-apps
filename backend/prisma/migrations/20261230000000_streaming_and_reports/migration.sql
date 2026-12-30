-- CreateEnum
CREATE TYPE "WatchDevice" AS ENUM ('PHONE', 'TABLET', 'COMPUTER', 'TV');

-- AlterEnum
ALTER TYPE "HomeRowKind" ADD VALUE 'FEATURED';

-- DropIndex
DROP INDEX "video_renditions_video_id_height_pixels_key";

-- AlterTable
ALTER TABLE "titles" ADD COLUMN     "age_rating" TEXT NOT NULL DEFAULT '13 and over';

-- AlterTable
ALTER TABLE "transcode_jobs" ADD COLUMN     "worker_name" TEXT;

-- AlterTable
ALTER TABLE "video_renditions" ADD COLUMN     "average_kbps" INTEGER NOT NULL,
ADD COLUMN     "codecs" TEXT NOT NULL,
ADD COLUMN     "frames_per_second" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "quality_pixels" INTEGER NOT NULL,
ADD COLUMN     "width_pixels" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "watch_sessions" ADD COLUMN     "country" TEXT,
ADD COLUMN     "device" "WatchDevice" NOT NULL DEFAULT 'COMPUTER';

-- CreateIndex
CREATE UNIQUE INDEX "video_renditions_video_id_quality_pixels_key" ON "video_renditions"("video_id", "quality_pixels");

