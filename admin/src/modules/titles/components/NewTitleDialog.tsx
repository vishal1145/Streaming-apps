import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useTitleActions } from "@/entities/title";
import { SelectField } from "@/shared/components/form/SelectField";
import { Dialog } from "@/shared/components/overlay/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/ui/TextField";
import { titlePath } from "@/shared/constants/appRoutes";
import { KIND_OPTIONS } from "../lib/titleOptions";
import { NEW_TITLE_SCHEMA } from "../schemas/titleSchemas";
import type { NewTitleForm } from "../types/editor";
import type { NewTitleDialogProps } from "../types/props";

export function NewTitleDialog({ isOpen, onClose }: NewTitleDialogProps) {
  const formId = useId();
  const navigate = useNavigate();
  const { create } = useTitleActions();
  const { register, handleSubmit, formState } = useForm<NewTitleForm>({
    resolver: zodResolver(NEW_TITLE_SCHEMA),
    defaultValues: { name: "", kind: "FILM" },
  });

  async function createDraft(newTitle: NewTitleForm) {
    const draft = await create.mutateAsync(newTitle);
    void navigate(titlePath(draft.id));
  }

  return (
    <Dialog
      isOpen={isOpen}
      title="New title"
      onClose={onClose}
      footer={
        <>
          <Button type="button" tone="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form={formId} tone="solid" isBusy={create.isPending}>
            Create draft
          </Button>
        </>
      }
    >
      <form
        id={formId}
        noValidate
        onSubmit={(event) => void handleSubmit(createDraft)(event)}
        className="flex flex-col gap-4"
      >
        <TextField
          label="Name"
          placeholder="For example, Harbour Lights"
          error={formState.errors.name?.message}
          {...register("name")}
        />
        <SelectField label="Kind" options={KIND_OPTIONS} {...register("kind")} />
        <p>It starts as a draft. You add the video, artwork and subtitles next.</p>
      </form>
    </Dialog>
  );
}
