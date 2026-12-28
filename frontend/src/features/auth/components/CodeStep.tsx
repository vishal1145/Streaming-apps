"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { TextField } from "@/shared/components/form/TextField";
import { Button } from "@/shared/components/ui/Button";
import type { CodeStepProps } from "../types/props";

const _CODE_LENGTH = 6;

export function CodeStep({ email, problem, isBusy, onSubmit, onChangeEmail }: CodeStepProps) {
  const [code, setCode] = useState("");

  function submitCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(code);
  }

  return (
    <form noValidate onSubmit={submitCode} className="flex flex-col gap-5">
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
      <Button type="submit" tone="accent" size="lg" isFullWidth isBusy={isBusy}>
        Start watching
      </Button>
      <Button type="button" tone="ghost" onClick={onChangeEmail}>
        Use another email
      </Button>
    </form>
  );
}
