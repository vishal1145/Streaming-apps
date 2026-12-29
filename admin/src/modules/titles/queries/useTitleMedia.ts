import { useQuery } from "@tanstack/react-query";
import type { Title } from "@/entities/title";
import { fetchTitleMedia } from "../api/titleMediaApi";

export function useTitleMedia(title: Title) {
  return useQuery({
    queryKey: ["title-media", title.id, title.status, title.videoCount],
    queryFn: () => fetchTitleMedia(title),
  });
}
