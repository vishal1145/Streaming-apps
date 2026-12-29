import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/core/query";
import { fetchUploads } from "../api/uploadsApi";
import { isMoving } from "../lib/uploadSteps";

export const UPLOAD_KEYS = createCacheKeys("uploads");

const _LOOK_AGAIN_MS = 1500;

export function useUploads() {
  return useQuery({
    queryKey: UPLOAD_KEYS.all,
    queryFn: fetchUploads,
    refetchInterval: (query) => (query.state.data?.some(isMoving) ? _LOOK_AGAIN_MS : false),
  });
}
