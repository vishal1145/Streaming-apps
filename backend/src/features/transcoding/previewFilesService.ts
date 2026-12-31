import { reportError } from "@/core/error-handling";
import { mediaStore, resolveInside, videoFolder } from "@/core/storage";
import { makeHoverClip } from "./makeHoverClip";
import { makeSeekFrames } from "./makeSeekFrames";
import * as previewFilesRepository from "./previewFilesRepository";
import type { ConvertedVideo, SeekFrames } from "./types/previewFiles";

export async function trySeekFrames(video: ConvertedVideo): Promise<SeekFrames | null> {
  try {
    const seekFrames = await makeSeekFrames(video);
    await mediaStore().publishFolder(resolveInside(videoFolder(video.videoId), seekFrames.folderPath));
    return seekFrames;
  } catch (error) {
    reportError(error, "Making the seek frames failed. The video works without them.");
    return null;
  }
}

export async function tryHoverClip(video: ConvertedVideo): Promise<boolean> {
  try {
    const clipPath = await makeHoverClip(video);
    await mediaStore().publishFile(resolveInside(videoFolder(video.videoId), clipPath));
    await previewFilesRepository.saveHoverClip(video.videoId, clipPath);
    return true;
  } catch (error) {
    reportError(error, "Making the hover clip failed. The video works without it.");
    return false;
  }
}

export async function addMissingHoverClips(): Promise<number> {
  const videos = await previewFilesRepository.findVideosWithoutHoverClip();
  let added = 0;
  for (const video of videos) if (await tryHoverClip(video)) added += 1;
  return added;
}

export async function addMissingSeekFrames(): Promise<number> {
  const videos = await previewFilesRepository.findVideosWithoutSeekFrames();
  let added = 0;
  for (const video of videos) {
    const seekFrames = await trySeekFrames(video);
    if (seekFrames === null) continue;
    await previewFilesRepository.saveSeekFrames(video.videoId, seekFrames);
    added += 1;
  }
  return added;
}
