"use client";

import Image from "next/image";
import { Shelf } from "@/shared/components/layout/Shelf";
import { NO_ARTWORK_URL } from "@/shared/constants/artwork";
import type { LanguageShelfProps } from "../types/props";

const _FITS_WITHOUT_SHOW_ALL = 4;

export function LanguageShelf({ films, onChoose }: LanguageShelfProps) {
  const languages = [...new Set(films.map((film) => film.language))];

  return (
    <Shelf title="Browse by language" canShowAll={languages.length > _FITS_WITHOUT_SHOW_ALL}>
      {languages.map((language) => {
        const inLanguage = films.filter((film) => film.language === language);
        const cover = inLanguage[0];
        return (
          <button
            key={language}
            type="button"
            onClick={() => onChoose(language)}
            className="shelf-item cursor-pointer rounded-xl p-2 text-left transition-colors hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent sm:p-3"
          >
            <span className="relative block aspect-square overflow-hidden rounded-full shadow-lg">
              {cover ? (
                <Image
                  src={cover.backdropUrl ?? NO_ARTWORK_URL}
                  alt=""
                  fill
                  sizes="200px"
                  className="object-cover"
                  style={{ objectPosition: `${cover.posterFocusPercent}% 50%` }}
                />
              ) : null}
            </span>
            <b className="mt-2.5 block truncate">{language}</b>
            <span className="text-sm text-soft">
              {inLanguage.length} {inLanguage.length === 1 ? "title" : "titles"}
            </span>
          </button>
        );
      })}
    </Shelf>
  );
}
