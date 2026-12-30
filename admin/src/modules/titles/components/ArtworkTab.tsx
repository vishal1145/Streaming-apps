import type { TitleProps } from "../types/props";
import { ArtworkFrame } from "./ArtworkFrame";

export function ArtworkTab({ title }: TitleProps) {
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-[2fr_1fr]">
      <ArtworkFrame title={title} kind="backdrop" heading="Backdrop" hint="16:9, at least 1920 × 1080." />
      <ArtworkFrame title={title} kind="poster" heading="Poster" hint="2:3, at least 1000 × 1500." />
    </div>
  );
}
