"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { TextField } from "@/shared/components/form/TextField";
import { Button } from "@/shared/components/ui/Button";
import type { EmailStepProps } from "../types/props";

export function EmailStep({ defaultEmail, problem, isBusy, onSubmit }: EmailStepProps) {
  const [email, setEmail] = useState(defaultEmail);

  function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(email);
  }

  return (
    <form noValidate onSubmit={submitEmail} className="flex flex-col gap-5">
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
      <Button type="submit" tone="accent" size="lg" isFullWidth isBusy={isBusy}>
        Send my code
      </Button>
    </form>
  );
}
