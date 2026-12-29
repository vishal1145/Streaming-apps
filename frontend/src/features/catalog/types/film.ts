import type { ReactNode } from "react";
import type { Crop } from "@/shared/types";

export type FilmKind = "FILM" | "SERIES" | "SHORT";

export type Scene = Readonly<{ name: string; startsAtSeconds: number; crop: Crop }>;

export type Film = Readonly<{
  id: string;
  name: string;
  kind: FilmKind;
  mood: string;
  language: string;
  runtimeSeconds: number;
  episodeCount: number;
  artworkUrl: string;
  artworkDescription: string;
  focusPercent: number;
  tint: string;
  hook: string;
  lines: readonly string[];
  scenes: readonly Scene[];
}>;

export type FilmProps = Readonly<{ film: Film }>;

export type FilmPosterProps = FilmProps & Readonly<{ sizes?: string }>;

export type FilmRowProps = FilmProps &
  Readonly<{ note: string; shape?: "poster" | "still"; onOpen: () => void; children?: ReactNode }>;
