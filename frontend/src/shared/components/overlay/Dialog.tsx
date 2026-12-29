"use client";

import { useId } from "react";
import type { DialogProps } from "@/shared/types";
import { ModalFrame } from "./ModalFrame";

export function Dialog({ isOpen, title, onClose, children, footer }: DialogProps) {
  const titleId = useId();

  return (
    <ModalFrame
      isOpen={isOpen}
      onClose={onClose}
      aria-labelledby={titleId}
      className="w-[min(34rem,calc(100vw-2rem))] rounded-2xl bg-panel shadow-2xl"
    >
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <h2 id={titleId} className="font-display text-3xl uppercase">
          {title}
        </h2>
        <div className="text-soft">{children}</div>
        {footer ? <div className="flex flex-wrap justify-end gap-2 pt-2">{footer}</div> : null}
      </div>
    </ModalFrame>
  );
}
