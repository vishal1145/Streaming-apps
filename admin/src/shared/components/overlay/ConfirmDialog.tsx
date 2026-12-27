import { Button } from "@/shared/components/ui/Button";
import type { ConfirmDialogProps } from "@/shared/types";
import { Dialog } from "./Dialog";

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  isDangerous = false,
  isBusy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      isOpen={isOpen}
      title={title}
      onClose={onCancel}
      footer={
        <>
          <Button type="button" tone="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" tone={isDangerous ? "danger" : "solid"} isBusy={isBusy} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      {message}
    </Dialog>
  );
}
