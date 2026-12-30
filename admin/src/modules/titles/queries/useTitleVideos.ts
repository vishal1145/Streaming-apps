import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { deleteSubtitle, fetchTitleVideos, replaceScenes, saveSubtitle } from "../api/titleMediaApi";

const _TITLE_VIDEOS = "title-videos";
const _LOOK_AGAIN_MS = 3000;

export function useTitleVideos(titleId: string) {
  return useQuery({
    queryKey: [_TITLE_VIDEOS, titleId],
    queryFn: () => fetchTitleVideos(titleId),
    refetchInterval: (query) => (query.state.data?.some((video) => video.isConverting) ? _LOOK_AGAIN_MS : false),
  });
}

export function useVideoActions() {
  const queryClient = useQueryClient();

  const afterChange = {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [_TITLE_VIDEOS] }),
    onError: (error: Error) => notify.fromError(error),
  };

  return {
    addSubtitle: useMutation({ mutationFn: saveSubtitle, ...afterChange }),
    removeSubtitle: useMutation({ mutationFn: deleteSubtitle, ...afterChange }),
    changeScenes: useMutation({ mutationFn: replaceScenes, ...afterChange }),
  };
}
