import { sampleReply } from "@/shared/lib/sampleReply";
import type { Film } from "../types/film";
import { SAMPLE_FILMS } from "./sampleFilms";

export function fetchFilms(): Promise<readonly Film[]> {
  return sampleReply(SAMPLE_FILMS);
}
