import { Link } from "react-router";
import { KIND_LABEL } from "@/entities/title";
import { uploadPathFor } from "@/shared/constants/appRoutes";
import type { TitleVideosProps } from "../types/props";
import { VideoGroup } from "./VideoGroup";

const _MAIN_HEADING = { FILM: "The film", SERIES: "Season 1", SHORT: "The short" };

export function VideosTab({ title, videos }: TitleVideosProps) {
  const trailers = videos.filter((video) => video.kind === "TRAILER");
  const mainVideos = videos.filter((video) => video.kind !== "TRAILER");
  const uploadPath = uploadPathFor(title.id);

  if (mainVideos.length === 0) {
    return (
      <>
        <p className="text-lg text-soft">
          No video yet. Upload the {KIND_LABEL[title.kind].toLowerCase()} to publish this title.
        </p>
        <Link
          to={uploadPath}
          className="mt-5 inline-flex h-10 items-center rounded-full bg-strong px-5 text-sm font-semibold text-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Upload a video
        </Link>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <VideoGroup
        heading={_MAIN_HEADING[title.kind]}
        addAddress={title.kind === "SERIES" ? uploadPath : undefined}
        artworkUrl={title.backdropUrl}
        videos={mainVideos}
      />
      {trailers.length > 0 ? <VideoGroup heading="Trailer" artworkUrl={title.backdropUrl} videos={trailers} /> : null}
    </div>
  );
}
