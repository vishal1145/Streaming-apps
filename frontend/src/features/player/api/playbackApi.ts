import { api } from "@/core/http";
import type { Playback } from "../types/player";

export function requestPlayback(videoId: string): Promise<Playback> {
  return api.post("/playback/videos/{videoId}/start", { path: { videoId } });
}

export function sendBeat(sessionId: string, positionSeconds: number): Promise<void> {
  return api.post("/playback/sessions/{sessionId}/beat", { path: { sessionId }, body: { positionSeconds } });
}
