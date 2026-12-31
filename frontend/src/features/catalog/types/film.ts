import type { DOMAttributes, ReactNode } from "react";
import type { DataOf } from "@/core/http";

export type Film = DataOf<"/catalog/titles">[number];

export type FilmKind = Film["kind"];

export type FilmVideo = Film["videos"][number];

export type HomeRow = DataOf<"/catalog/home">[number];

export type FilmProps = Readonly<{ film: Film }>;

export type FilmPosterProps = FilmProps & Readonly<{ sizes?: string }>;

export type PointHandlers = Pick<
  DOMAttributes<HTMLButtonElement>,
  "onPointerEnter" | "onPointerLeave" | "onPointerCancel" | "onFocus" | "onBlur"
>;

export type FilmRowProps = FilmProps &
  Readonly<{
    note: string;
    shape?: "poster" | "still";
    pointHandlers?: PointHandlers;
    onOpen: () => void;
    children?: ReactNode;
  }>;
