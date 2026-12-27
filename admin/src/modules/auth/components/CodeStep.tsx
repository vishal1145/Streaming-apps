import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/ui/TextField";
import { notify } from "@/shared/lib/notify";
import { useVerifyCode } from "../mutations/useVerifyCode";
import { CODE_FORM_SCHEMA, SIGN_IN_CODE_LENGTH } from "../schemas/signInSchemas";
import type { CodeForm, CodeStepProps } from "../types";

export function CodeStep({ email, onChangeEmail }: CodeStepProps) {
  const verifyCode = useVerifyCode();
  const form = useForm<CodeForm>({ resolver: zodResolver(CODE_FORM_SCHEMA), defaultValues: { code: "" } });

  function handleValidCode({ code }: CodeForm) {
    verifyCode.mutate({ email, code }, { onError: (error) => notify.fromError(error, "That code did not work") });
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void form.handleSubmit(handleValidCode)(event)}
      className="flex flex-col gap-5"
    >
      <TextField
        label="Sign-in code"
        variant="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={SIGN_IN_CODE_LENGTH}
        autoFocus
        hint={`We sent a ${SIGN_IN_CODE_LENGTH}-digit code to ${email}.`}
        error={form.formState.errors.code?.message}
        {...form.register("code")}
      />
      <Button type="submit" size="lg" isFullWidth isBusy={verifyCode.isPending}>
        Sign in
      </Button>
      <Button type="button" tone="neutral" isFullWidth onClick={onChangeEmail}>
        Use a different email
      </Button>
    </form>
  );
}
