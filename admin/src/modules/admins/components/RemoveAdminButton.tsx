import { ConfirmDialog } from "@/shared/components/overlay/ConfirmDialog";
import { Button } from "@/shared/components/ui/Button";
import { useDisclosure } from "@/shared/hooks/useDisclosure";
import { useAdminActions } from "../queries/useAdmins";
import type { AdminProps } from "../types/props";

export function RemoveAdminButton({ admin }: AdminProps) {
  const question = useDisclosure();
  const { remove } = useAdminActions();

  return (
    <>
      <Button type="button" tone="neutral" size="sm" aria-label={`Remove ${admin.name}`} onClick={question.open}>
        Remove
      </Button>
      <ConfirmDialog
        isOpen={question.isOpen}
        title={`Remove ${admin.name}?`}
        message="They can no longer open Kissa Studio. Their viewer account stays."
        confirmLabel="Remove admin"
        isDangerous
        isBusy={remove.isPending}
        onConfirm={() => remove.mutate(admin.id)}
        onCancel={question.close}
      />
    </>
  );
}
