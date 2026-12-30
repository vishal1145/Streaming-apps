import { Link } from "react-router";
import { ThumbnailText } from "@/shared/components/ui/ThumbnailText";
import { formatClock } from "@/shared/lib/formatters";
import type { VideoGroupProps } from "../types/props";
import { QualityMarks } from "./QualityMarks";

export function VideoGroup({ heading, addAddress, artworkUrl, videos }: VideoGroupProps) {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-extrabold tracking-tight">{heading}</h2>
        {addAddress ? (
          <Link to={addAddress} className="text-sm font-bold text-soft hover:text-strong hover:underline">
            Add an episode
          </Link>
        ) : null}
      </div>
      <ol>
        {videos.map((video, position) => (
          <li
            key={video.id}
            className="grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-3.5 rounded-lg px-2.5 py-2 hover:bg-tile md:grid-cols-[1.75rem_minmax(0,1fr)_auto_5rem]"
          >
            <span className="text-right font-mono text-sm text-soft">{position + 1}</span>
            <ThumbnailText
              imageUrl={artworkUrl}
              heading={video.name}
              note={video.problem ?? (video.kind === "TRAILER" ? "Plays before sign-up" : "")}
            />
            <QualityMarks video={video} />
            <span className="hidden text-right font-mono text-sm text-soft md:inline">
              {formatClock(video.durationSeconds)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
