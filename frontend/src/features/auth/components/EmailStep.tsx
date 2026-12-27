"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { readErrorMessage } from "@/core/error-handling";
import { TextField } from "@/shared/components/form/TextField";
import { Button } from "@/shared/components/ui/Button";
import { useRequestCode } from "../mutations/useRequestCode";
import { EMAIL_SCHEMA } from "../schemas/signInSchemas";
import type { EmailStepProps } from "../types/props";

export function EmailStep({ onCodeSent }: EmailStepProps) {
  const requestCode = useRequestCode();
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState<string>();

  function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const checkedEmail = EMAIL_SCHEMA.safeParse(email.trim());
    if (!checkedEmail.success) {
      setProblem(checkedEmail.error.issues[0]?.message);
      return;
    }
    setProblem(undefined);
    requestCode.mutate(checkedEmail.data, {
      onSuccess: () => onCodeSent(checkedEmail.data),
      onError: (error) => setProblem(readErrorMessage(error)),
    });
  }

  return (
    <form noValidate onSubmit={sendCode} className="flex flex-col gap-5">
      <TextField
        label="Email address"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="name@domain.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={problem}
      />
      <Button type="submit" tone="accent" size="lg" isFullWidth isBusy={requestCode.isPending}>
        Send my code
      </Button>
    </form>
  );
}
