"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { classNames } from "@/shared/lib/classNames";
import type { ModalFrameProps } from "@/shared/types";

export function ModalFrame({ isOpen, onClose, className, children, ...names }: ModalFrameProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function closeOnBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={closeOnBackdropClick}
      className={classNames("m-auto p-0 text-strong backdrop:bg-black/70", className)}
      {...names}
    >
      {children}
    </dialog>
  );
}
