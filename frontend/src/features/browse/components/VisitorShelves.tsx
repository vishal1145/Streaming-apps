"use client";

import { isFreeToWatch } from "@/features/catalog";
import type { VisitorShelvesProps } from "../types/shelves";
import { FilmShelf } from "./FilmShelf";
import { LanguageShelf } from "./LanguageShelf";

const _TRENDING_COUNT = 8;
const _NEW_THIS_WEEK_IDS = ["the-understudy", "after-sign-off", "salt-road", "deep-blue-school", "orbit-nine"];
const _DARK_MOODS = ["Mystery", "Thriller"];

export function VisitorShelves({ films, shorts, onChooseLanguage }: VisitorShelvesProps) {
  const longFilms = films.filter((film) => !isFreeToWatch(film));

  return (
    <>
      <FilmShelf title="Trending now" films={longFilms.slice(0, _TRENDING_COUNT)} />
      <FilmShelf title="Watch right now" note="Shorts play without an account" films={shorts} />
      <LanguageShelf films={films} onChoose={onChooseLanguage} />
      <FilmShelf title="New this week" films={films.filter((film) => _NEW_THIS_WEEK_IDS.includes(film.id))} />
      <FilmShelf
        title="Keep the lights on"
        note="Mysteries and thrillers"
        films={longFilms.filter((film) => _DARK_MOODS.includes(film.mood))}
      />
    </>
  );
}
