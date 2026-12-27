"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { readErrorMessage } from "@/core/error-handling";
import { TextField } from "@/shared/components/form/TextField";
import { Button } from "@/shared/components/ui/Button";
import { useVerifyCode } from "../mutations/useVerifyCode";
import { SIGN_IN_CODE_SCHEMA } from "../schemas/signInSchemas";
import type { CodeStepProps } from "../types/props";

const _CODE_LENGTH = 6;

export function CodeStep({ email, onSignedIn, onUseAnotherEmail }: CodeStepProps) {
  const verifyCode = useVerifyCode();
  const [code, setCode] = useState("");
  const [problem, setProblem] = useState<string>();

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const checkedCode = SIGN_IN_CODE_SCHEMA.safeParse(code.trim());
    if (!checkedCode.success) {
      setProblem(checkedCode.error.issues[0]?.message);
      return;
    }
    setProblem(undefined);
    verifyCode.mutate(
      { email, code: checkedCode.data },
      { onSuccess: onSignedIn, onError: (error) => setProblem(readErrorMessage(error)) },
    );
  }

  return (
    <form noValidate onSubmit={signIn} className="flex flex-col gap-5">
      <TextField
        label="Six-digit code"
        variant="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={_CODE_LENGTH}
        autoFocus
        value={code}
        onChange={(event) => setCode(event.target.value)}
        hint={`We mailed it to ${email}. It works for 10 minutes.`}
        error={problem}
      />
      <Button type="submit" tone="accent" size="lg" isFullWidth isBusy={verifyCode.isPending}>
        Start watching
      </Button>
      <Button type="button" tone="ghost" onClick={onUseAnotherEmail}>
        Use another email
      </Button>
    </form>
  );
}
