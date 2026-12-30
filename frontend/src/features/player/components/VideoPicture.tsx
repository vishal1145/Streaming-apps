"use client";

import { Still } from "@/shared/components/ui/Still";
import { useVideoSlot } from "../hooks/useVideoSlot";
import { usePlayer } from "../store/usePlayer";
import type { VideoPictureProps } from "../types/props";
import { HeldFrame } from "./HeldFrame";

export function VideoPicture({ film, place }: VideoPictureProps) {
  const slotRef = useVideoSlot(place);
  const hasPicture = usePlayer((player) => player.hasPicture || player.heldSeconds !== null);

  return (
    <>
      {hasPicture ? null : (
        <div className="absolute inset-0">
          <Still imageUrl={film.backdropUrl} description={`Artwork of ${film.name}`} sizes="100vw" frame="h-full" />
        </div>
      )}
      <div ref={slotRef} className="absolute inset-0" />
      <HeldFrame />
    </>
  );
}
