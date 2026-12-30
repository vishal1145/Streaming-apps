import { TrashIcon } from "@/shared/components/icons/commonIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { useVideoActions } from "../queries/useTitleVideos";
import type { TitleVideosProps } from "../types/props";
import { AddSubtitle } from "./AddSubtitle";

export function SubtitlesTab({ videos }: TitleVideosProps) {
  const { removeSubtitle } = useVideoActions();
  const mainVideos = videos.filter((video) => video.kind !== "TRAILER");

  if (mainVideos.length === 0) {
    return <p className="text-lg text-soft">Subtitles are added once the video is uploaded.</p>;
  }

  return (
    <div className="flex max-w-2xl flex-col gap-9">
      {mainVideos.map((video) => (
        <section key={video.id} aria-label={`Subtitles of ${video.name}`}>
          <h2 className="mb-3 text-xl font-extrabold tracking-tight">{video.name}</h2>
          <ul>
            {video.subtitles.map((subtitle) => (
              <li
                key={subtitle.id}
                className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-line p-2"
              >
                <span className="font-mono text-sm text-soft">{subtitle.language}</span>
                <b className="text-lg">{subtitle.label}</b>
                <IconButton
                  label={`Remove ${subtitle.label}`}
                  className="size-8 bg-transparent"
                  onClick={() => removeSubtitle.mutate({ videoId: video.id, language: subtitle.language })}
                >
                  <TrashIcon className="size-4" />
                </IconButton>
              </li>
            ))}
          </ul>
          <AddSubtitle video={video} />
        </section>
      ))}
    </div>
  );
}
