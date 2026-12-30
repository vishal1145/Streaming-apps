"use client";

import { categoryText, lengthText, mainVideosOf } from "@/features/catalog";
import type { FilmProps } from "@/features/catalog";
import { SaveButton } from "@/features/library";

export function FilmDetails({ film }: FilmProps) {
  const languages = [...new Set(mainVideosOf(film).flatMap((video) => video.subtitleLanguages))];
  const subtitles = languages.length > 0 ? [`subtitles in ${languages.join(" and ")}`] : [];
  const facts = [categoryText(film), lengthText(film), film.language, ...subtitles];

  return (
    <header className="mt-4.5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <div className="flex-[1_1_18rem]">
          <h1 className="text-2xl/tight font-extrabold tracking-tight sm:text-3xl/tight">{film.name}</h1>
          <p className="text-soft">{facts.join(" · ")}</p>
        </div>
        <SaveButton film={film} isLabelShown />
      </div>
      <p className="mt-3 max-w-3xl text-lg/snug text-pretty text-soft">{film.openingLine}</p>
    </header>
  );
}
