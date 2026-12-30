import { api } from "@/core/http";
import type { NewSubtitle, SceneChange, SubtitleChoice, TitleVideo } from "../types/editor";

const _SRT_FILE = /\.srt$/iu;

export function fetchTitleVideos(titleId: string): Promise<readonly TitleVideo[]> {
  return api.get("/admin/titles/{titleId}/videos", { path: { titleId } });
}

export async function saveSubtitle({ videoId, language, label, file }: NewSubtitle): Promise<void> {
  const type = _SRT_FILE.test(file.name) ? "application/x-subrip" : "text/vtt";
  await api.put("/admin/videos/{videoId}/subtitles/{language}", {
    path: { videoId, language },
    query: { label },
    file: { content: await file.text(), type },
  });
}

export function deleteSubtitle({ videoId, language }: SubtitleChoice): Promise<void> {
  return api.delete("/admin/videos/{videoId}/subtitles/{language}", { path: { videoId, language } });
}

export function replaceScenes({ videoId, scenes }: SceneChange): Promise<void> {
  return api.put("/admin/videos/{videoId}/scenes", { path: { videoId }, body: { scenes } });
}
