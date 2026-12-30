-- AlterTable
ALTER TABLE "videos" ADD COLUMN     "hover_clip_path" TEXT;

-- CreateTable
CREATE TABLE "seek_frames" (
    "video_id" UUID NOT NULL,
    "folder_path" TEXT NOT NULL,
    "seconds_between" INTEGER NOT NULL,
    "frame_count" INTEGER NOT NULL,
    "frame_width" INTEGER NOT NULL,
    "frame_height" INTEGER NOT NULL,
    "frames_per_row" INTEGER NOT NULL,
    "frames_per_sheet" INTEGER NOT NULL,

    CONSTRAINT "seek_frames_pkey" PRIMARY KEY ("video_id")
);

-- AddForeignKey
ALTER TABLE "seek_frames" ADD CONSTRAINT "seek_frames_video_id_fkey" FOREIGN KEY ("video_id") REFERENCES "videos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
