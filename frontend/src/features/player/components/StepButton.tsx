"use client";

import { NextIcon, PreviousIcon } from "@/shared/components/icons/playerIcons";
import { useStepFilm } from "../hooks/useStepFilm";
import type { StepButtonProps } from "../types/controls";
import { PlainControl } from "./PlainControl";

export function StepButton({ step }: StepButtonProps) {
  const stepFilm = useStepFilm();

  return (
    <PlainControl label={step > 0 ? "Next film" : "Previous film"} onClick={() => stepFilm(step)}>
      {step > 0 ? <NextIcon /> : <PreviousIcon />}
    </PlainControl>
  );
}
