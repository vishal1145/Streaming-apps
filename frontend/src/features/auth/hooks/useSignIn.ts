"use client";

import { useState } from "react";
import type * as zod from "zod";
import { readErrorMessage } from "@/core/error-handling";
import { useSendCode } from "../mutations/useSendCode";
import { useVerifyCode } from "../mutations/useVerifyCode";
import { EMAIL_SCHEMA, SIGN_IN_CODE_SCHEMA } from "../schemas/signInSchemas";
import type { SignInStage } from "../types/signIn";

export function useSignIn() {
  const sendCodeRequest = useSendCode();
  const verifyCodeRequest = useVerifyCode();
  const [stage, setStage] = useState<SignInStage>("email");
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState<string>();

  function readChecked<Value>(schema: zod.ZodType<Value>, typedText: string): Value | undefined {
    const checked = schema.safeParse(typedText.trim());
    setProblem(checked.success ? undefined : checked.error.issues[0]?.message);
    return checked.success ? checked.data : undefined;
  }

  function showError(error: unknown): void {
    setProblem(readErrorMessage(error));
  }

  function sendCode(typedEmail: string): void {
    const checkedEmail = readChecked(EMAIL_SCHEMA, typedEmail);
    if (checkedEmail === undefined) return;

    sendCodeRequest.mutate(checkedEmail, {
      onSuccess() {
        setEmail(checkedEmail);
        setStage("code");
      },
      onError: showError,
    });
  }

  function submitCode(typedCode: string): void {
    const code = readChecked(SIGN_IN_CODE_SCHEMA, typedCode);
    if (code === undefined) return;

    verifyCodeRequest.mutate({ email, code }, { onError: showError });
  }

  function changeEmail(): void {
    setProblem(undefined);
    setStage("email");
  }

  return {
    stage,
    email,
    problem,
    isBusy: sendCodeRequest.isPending || verifyCodeRequest.isPending,
    sendCode,
    submitCode,
    changeEmail,
  };
}
