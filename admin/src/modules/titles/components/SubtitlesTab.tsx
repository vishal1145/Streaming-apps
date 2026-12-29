import { countText } from "@/shared/lib/countText";
import type { TitleMediaProps } from "../types/props";

export function SubtitlesTab({ media }: TitleMediaProps) {
  if (media.subtitles.length === 0) {
    return <p className="text-lg text-soft">Subtitles are added once the video is uploaded.</p>;
  }

  return (
    <section className="max-w-2xl">
      <h2 className="mb-3 text-xl font-extrabold tracking-tight">Subtitles</h2>
      <ul>
        {media.subtitles.map((subtitle) => (
          <li
            key={subtitle.id}
            className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-3 border-t border-line p-2"
          >
            <span className="font-mono text-sm text-soft">{subtitle.code}</span>
            <span>
              <b className="block text-lg">{subtitle.language}</b>
              <span className="text-sm text-soft">{countText(subtitle.lineCount, "line")}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
