import { sampleReply } from "@/shared/lib/sampleReply";
import type { NewTitle, Title, TitleUpdate } from "../types/title";
import { SAMPLE_TITLES } from "./sampleTitles";

const _DRAFT_LOOK = { artworkUrl: "/sample-art/orbit.svg", tint: "#232c66" };

let _titles: Title[] = SAMPLE_TITLES;

export function fetchTitles(): Promise<Title[]> {
  return sampleReply(_titles);
}

export function updateTitle({ titleId, change }: TitleUpdate): Promise<void> {
  const updatedAt = new Date().toISOString();
  _titles = _titles.map((title) => (title.id === titleId ? { ...title, ...change, updatedAt } : title));
  return sampleReply(undefined);
}

export function createTitle({ name, kind }: NewTitle): Promise<Title> {
  const draft: Title = {
    ..._DRAFT_LOOK,
    id: crypto.randomUUID(),
    name,
    kind,
    status: "DRAFT",
    category: "Drama",
    language: "Hindi",
    year: new Date().getFullYear(),
    synopsis: "",
    ageRating: "13 and over",
    videoCount: 0,
    runtimeSeconds: null,
    viewCount: 0,
    likeCount: 0,
    commentCount: 0,
    updatedAt: new Date().toISOString(),
  };
  _titles = [draft, ..._titles];
  return sampleReply(draft);
}

export function deleteTitle(titleId: string): Promise<void> {
  _titles = _titles.filter((title) => title.id !== titleId);
  return sampleReply(undefined);
}
