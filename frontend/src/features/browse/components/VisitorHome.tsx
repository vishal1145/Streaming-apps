"use client";

import { useState } from "react";
import { isFreeToWatch } from "@/features/catalog";
import type { FilmKind } from "@/features/catalog";
import { Chip } from "@/shared/components/ui/Chip";
import type { VisitorFilter } from "../types/home";
import type { FilmListProps } from "../types/props";
import { AppFootnote } from "./AppFootnote";
import { FilmTile } from "./FilmTile";
import { SectionHeading } from "@/shared/components/layout/SectionHeading";
import { VisitorShelves } from "./VisitorShelves";

const _KIND_CHIPS: readonly { kind: FilmKind | "ALL"; label: string }[] = [
  { kind: "ALL", label: "All" },
  { kind: "FILM", label: "Films" },
  { kind: "SERIES", label: "Series" },
  { kind: "SHORT", label: "Shorts" },
];

export function VisitorHome({ films }: FilmListProps) {
  const [filter, setFilter] = useState<VisitorFilter>({ kind: "ALL", language: null });
  const { kind, language } = filter;
  const matching = films.filter((film) => (language === null ? film.kind === kind : film.language === language));
  const heading = language === null ? _KIND_CHIPS.find((chip) => chip.kind === kind)?.label : `In ${language}`;

  return (
    <>
      <h1 className="sr-only">Kissa Originals, free films, series and shorts</h1>
      <div role="group" aria-label="Show" className="mb-7 flex flex-wrap gap-2">
        {_KIND_CHIPS.map((chip) => (
          <Chip
            key={chip.kind}
            label={chip.label}
            isPressed={language === null && chip.kind === kind}
            onPress={() => setFilter({ kind: chip.kind, language: null })}
          />
        ))}
        {language === null ? null : (
          <Chip label={`${language} ×`} isPressed onPress={() => setFilter({ kind: "ALL", language: null })} />
        )}
      </div>
      {language === null && kind === "ALL" ? (
        <VisitorShelves
          films={films}
          onChooseLanguage={(chosen) => setFilter({ kind: "ALL", language: chosen })}
          shorts={films.filter(isFreeToWatch)}
        />
      ) : (
        <section aria-label={heading}>
          <SectionHeading
            title={heading ?? ""}
            note={`${matching.length} ${matching.length === 1 ? "title" : "titles"}`}
          />
          <div className="poster-grid -mx-2">
            {matching.map((film) => (
              <FilmTile key={film.id} film={film} />
            ))}
          </div>
        </section>
      )}
      <AppFootnote />
    </>
  );
}
