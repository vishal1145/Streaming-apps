import type { ChangeEvent } from "react";
import { useTitleActions } from "@/entities/title";
import { NO_ARTWORK_URL } from "@/shared/constants/artwork";
import { classNames } from "@/shared/lib/classNames";
import { notify } from "@/shared/lib/notify";
import type { ArtworkFrameProps } from "../types/props";

const _IMAGE_TYPES = "image/jpeg,image/png,image/webp";

export function ArtworkFrame({ title, kind, heading, hint }: ArtworkFrameProps) {
  const { changeArtwork } = useTitleActions();

  function replaceWith(event: ChangeEvent<HTMLInputElement>) {
    const image = event.target.files?.[0];
    event.target.value = "";
    if (image === undefined) return;
    changeArtwork.mutate(
      { titleId: title.id, kind, image },
      { onSuccess: () => notify.success(`${heading} replaced`) },
    );
  }

  return (
    <figure>
      <h2 className="mb-3 text-xl font-extrabold tracking-tight">{heading}</h2>
      <img
        src={(kind === "poster" ? title.posterUrl : title.backdropUrl) ?? NO_ARTWORK_URL}
        alt={`${heading} for ${title.name}`}
        className={classNames(
          "w-full rounded-xl bg-tile object-cover",
          kind === "poster" ? "aspect-2/3" : "aspect-video",
        )}
      />
      <figcaption className="mt-2 text-sm text-soft">{hint}</figcaption>
      <label className="mt-3 inline-flex h-9 cursor-pointer items-center rounded-full bg-tile px-4 text-sm font-bold focus-within:outline-2 focus-within:outline-accent hover:bg-raised">
        {changeArtwork.isPending ? "One moment…" : `Replace the ${kind}`}
        <input type="file" accept={_IMAGE_TYPES} onChange={replaceWith} className="sr-only" />
      </label>
    </figure>
  );
}
