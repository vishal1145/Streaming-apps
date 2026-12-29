import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { SelectField } from "@/shared/components/form/SelectField";
import { Dialog } from "@/shared/components/overlay/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/ui/TextField";
import { notify } from "@/shared/lib/notify";
import { ROLE_OPTIONS } from "../lib/roleOptions";
import { useAdminActions } from "../queries/useAdmins";
import { ADMIN_INVITE_SCHEMA } from "../schemas/adminSchemas";
import type { AdminInvite } from "../types/admin";
import type { InviteDialogProps } from "../types/props";

export function InviteDialog({ isOpen, onClose }: InviteDialogProps) {
  const formId = useId();
  const { invite } = useAdminActions();
  const { register, handleSubmit, reset, formState } = useForm<AdminInvite>({
    resolver: zodResolver(ADMIN_INVITE_SCHEMA),
    defaultValues: { email: "", role: "ADMIN" },
  });

  function sendInvite(details: AdminInvite) {
    invite.mutate(details, {
      onSuccess() {
        notify.success(`${details.email} invited`);
        reset();
        onClose();
      },
    });
  }

  return (
    <Dialog
      isOpen={isOpen}
      title="Invite an admin"
      onClose={onClose}
      footer={
        <>
          <Button type="button" tone="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form={formId} tone="solid" isBusy={invite.isPending}>
            Send invite
          </Button>
        </>
      }
    >
      <form
        id={formId}
        noValidate
        onSubmit={(event) => void handleSubmit(sendInvite)(event)}
        className="flex flex-col gap-4"
      >
        <TextField
          label="Email"
          type="email"
          placeholder="name@company.com"
          error={formState.errors.email?.message}
          {...register("email")}
        />
        <SelectField
          label="Role"
          hint="Admins manage content and comments. Super admins also manage admins and settings."
          options={ROLE_OPTIONS}
          {...register("role")}
        />
      </form>
    </Dialog>
  );
}
