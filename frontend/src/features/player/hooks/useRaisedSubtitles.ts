"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { raiseSubtitles } from "../engine/subtitlePlace";
import { videoElement } from "../engine/videoElement";
import { usePlayer } from "../store/usePlayer";

export function useRaisedSubtitles(isRaised: boolean, controlsRef: RefObject<HTMLElement | null>): void {
  const hasPicture = usePlayer((player) => player.hasPicture);

  useEffect(() => {
    if (!isRaised || !hasPicture || controlsRef.current === null) return undefined;
    const { clientWidth, clientHeight } = videoElement();
    return raiseSubtitles({
      screenHeight: clientHeight,
      pictureSize: { width: clientWidth, height: clientHeight },
      coveredHeight: controlsRef.current.offsetHeight,
    });
  }, [isRaised, hasPicture, controlsRef]);
}
