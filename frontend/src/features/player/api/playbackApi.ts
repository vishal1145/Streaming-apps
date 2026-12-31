import { api } from "@/core/http";
import type { Playback, PreparedPlayback } from "../types/player";

export function requestPreparedPlayback(videoId: string): Promise<PreparedPlayback> {
  return api.get("/playback/videos/{videoId}/prepared", { path: { videoId } });
}

export function requestPlayback(videoId: string): Promise<Playback> {
  return api.post("/playback/videos/{videoId}/start", { path: { videoId } });
}

export function sendBeat(sessionId: string, positionSeconds: number): Promise<void> {
  return api.post("/playback/sessions/{sessionId}/beat", { path: { sessionId }, body: { positionSeconds } });
}
