import { api } from "@/core/http";
import type { ArtworkChange, CreatedTitle, NewTitle, Title, TitleUpdate } from "../types/title";

export function fetchTitles(): Promise<readonly Title[]> {
  return api.get("/admin/titles");
}

export function createTitle(newTitle: NewTitle): Promise<CreatedTitle> {
  return api.post("/admin/titles", { body: newTitle });
}

export function updateTitle({ titleId, change }: TitleUpdate): Promise<void> {
  return api.patch("/admin/titles/{titleId}", { path: { titleId }, body: change });
}

export function deleteTitle(titleId: string): Promise<void> {
  return api.delete("/admin/titles/{titleId}", { path: { titleId } });
}

export function replaceArtwork({ titleId, kind, image }: ArtworkChange): Promise<void> {
  const file = { content: image, type: image.type };
  return api.put("/admin/titles/{titleId}/artwork/{kind}", { path: { titleId, kind }, file });
}
