import type { ArtworkFrameProps, TitleProps } from "../types/props";

function _ArtworkFrame({ heading, hint, children }: ArtworkFrameProps) {
  return (
    <figure>
      <h2 className="mb-3 text-xl font-extrabold tracking-tight">{heading}</h2>
      {children}
      <figcaption className="mt-2 text-sm text-soft">{hint}</figcaption>
    </figure>
  );
}

export function ArtworkTab({ title }: TitleProps) {
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-[2fr_1fr]">
      <_ArtworkFrame heading="Backdrop" hint="16:9, at least 1920 × 1080.">
        <img
          src={title.artworkUrl}
          alt={`Backdrop for ${title.name}`}
          className="aspect-video w-full rounded-xl object-cover"
        />
      </_ArtworkFrame>
      <_ArtworkFrame heading="Poster" hint="2:3, at least 1000 × 1500.">
        <img
          src={title.artworkUrl}
          alt={`Poster for ${title.name}`}
          className="aspect-2/3 w-full rounded-xl object-cover"
        />
      </_ArtworkFrame>
      <p className="text-soft sm:col-span-2">Replacing artwork is switched on when file uploads are connected.</p>
    </div>
  );
}
