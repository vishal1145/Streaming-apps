"use client";

import { classNames } from "@/shared/lib/classNames";
import { usePlayer } from "../store/usePlayer";
import { JumpButton } from "./JumpButton";
import { PlayButton } from "./PlayButton";
import { StepButton } from "./StepButton";

export function TouchControls() {
  const isWaiting = usePlayer((player) => player.isWaiting);
  const hasProblem = usePlayer((player) => player.problem !== null);
  if (hasProblem) return null;

  return (
    <div className="big-touch-targets absolute top-1/2 left-1/2 hidden -translate-1/2 items-center gap-2 touch-screen:flex">
      <StepButton step={-1} />
      <JumpButton seconds={-10} />
      <span className={classNames("grid", isWaiting && "invisible")}>
        <PlayButton />
      </span>
      <JumpButton seconds={10} />
      <StepButton step={1} />
    </div>
  );
}
