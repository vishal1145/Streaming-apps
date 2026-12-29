"use client";

import { ModalFrame } from "@/shared/components/overlay/ModalFrame";
import { useTitleGate } from "../store/useTitleGate";
import { GateCard } from "./GateCard";

export function TitleGate() {
  const film = useTitleGate((gate) => gate.film);
  const closeGate = useTitleGate((gate) => gate.close);

  return (
    <ModalFrame
      isOpen={film !== null}
      onClose={closeGate}
      aria-label={film?.name}
      className="w-[min(50rem,calc(100vw-2rem))] bg-transparent"
    >
      {film ? <GateCard film={film} /> : null}
      <button
        type="button"
        onClick={closeGate}
        className="mx-auto mt-3 block cursor-pointer rounded-full px-4 py-2 font-bold text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-accent"
      >
        Close
      </button>
    </ModalFrame>
  );
}
