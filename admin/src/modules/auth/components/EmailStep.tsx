import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/ui/TextField";
import { notify } from "@/shared/lib/notify";
import { useRequestCode } from "../mutations/useRequestCode";
import { EMAIL_FORM_SCHEMA } from "../schemas/signInSchemas";
import type { EmailForm, EmailStepProps } from "../types";

export function EmailStep({ onCodeSent }: EmailStepProps) {
  const requestCode = useRequestCode();
  const form = useForm<EmailForm>({ resolver: zodResolver(EMAIL_FORM_SCHEMA), defaultValues: { email: "" } });

  function handleValidEmail({ email }: EmailForm) {
    requestCode.mutate(email, {
      onSuccess: () => onCodeSent(email),
      onError: (error) => notify.fromError(error, "Could not send the code"),
    });
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void form.handleSubmit(handleValidEmail)(event)}
      className="flex flex-col gap-5"
    >
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        autoFocus
        error={form.formState.errors.email?.message}
        {...form.register("email")}
      />
      <Button type="submit" size="lg" isFullWidth isBusy={requestCode.isPending}>
        Send sign-in code
      </Button>
    </form>
  );
}
