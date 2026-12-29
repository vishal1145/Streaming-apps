import { KIND_LABEL, lengthText, TitleStatusText } from "@/entities/title";
import type { TitleProps } from "../types/props";

export function TitleBanner({ title }: TitleProps) {
  return (
    <header className="grid items-end gap-6 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] sm:gap-9">
      <img src={title.artworkUrl} alt="" className="aspect-16/10 w-full max-w-85 rounded-xl object-cover shadow-2xl" />
      <div>
        <p className="mb-2 flex items-center gap-2.5 text-sm font-bold">
          {KIND_LABEL[title.kind]}
          {title.status === "PUBLISHED" ? null : <TitleStatusText status={title.status} />}
        </p>
        <h1 className="font-display text-5xl/none text-balance uppercase lg:text-7xl/none">{title.name}</h1>
        <p className="mt-3.5 font-semibold text-soft">
          {[title.category, title.language, title.year, lengthText(title)].join(" · ")}
        </p>
      </div>
    </header>
  );
}
