import Image from "next/image";
import { NO_ARTWORK_URL } from "@/shared/constants/artwork";
import type { PosterProps } from "@/shared/types";

const _SIZES_ON_A_SHELF = "(max-width: 640px) 42vw, (max-width: 1280px) 22vw, 220px";
const _CENTRE_PERCENT = 50;

export function Poster({
  title,
  imageUrl,
  label = "Kissa original",
  focusPercent = _CENTRE_PERCENT,
  sizes = _SIZES_ON_A_SHELF,
}: PosterProps) {
  return (
    <div className="@container relative aspect-2/3 w-full overflow-hidden rounded-xl bg-tile text-left">
      <Image
        src={imageUrl ?? NO_ARTWORK_URL}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: `${focusPercent}% 50%` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-black/35" />
      <span className="absolute top-[6cqw] left-[7cqw] text-[5cqw] font-bold tracking-widest text-white/80 uppercase">
        {label}
      </span>
      <span className="absolute inset-x-[7cqw] bottom-[7cqw] font-display text-[15cqw]/[0.95] text-white uppercase">
        {title}
      </span>
    </div>
  );
}
