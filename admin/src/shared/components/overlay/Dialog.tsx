import { useEffect, useId, useRef } from "react";
import type { MouseEvent } from "react";
import type { DialogProps } from "@/shared/types";

export function Dialog({ isOpen, title, onClose, children, footer }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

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
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={closeOnBackdropClick}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-2xl bg-panel p-0 text-strong shadow-2xl backdrop:bg-black/60"
    >
      <div className="flex flex-col gap-4 p-6">
        <h2 id={titleId} className="font-display text-2xl uppercase">
          {title}
        </h2>
        <div className="text-sm text-soft">{children}</div>
        {footer ? <div className="flex justify-end gap-2 pt-2">{footer}</div> : null}
      </div>
    </dialog>
  );
}
