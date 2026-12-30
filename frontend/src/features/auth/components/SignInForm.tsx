"use client";

import { useSignInOptions } from "../queries/useSignInOptions";
import { useSignIn } from "../hooks/useSignIn";
import { readSignInProblem } from "../lib/signInProblems";
import type { SignInFormProps } from "../types/props";
import { CodeStep } from "./CodeStep";
import { EmailStep } from "./EmailStep";
import { GoogleSignIn } from "./GoogleSignIn";

export function SignInForm({ problemCode, nextPath }: SignInFormProps) {
  const signIn = useSignIn();
  const { data: options } = useSignInOptions();
  const googleProblem = readSignInProblem(problemCode);

  if (signIn.stage === "code") {
    return (
      <CodeStep
        email={signIn.email}
        problem={signIn.problem}
        isBusy={signIn.isBusy}
        onSubmit={signIn.submitCode}
        onChangeEmail={signIn.changeEmail}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {googleProblem ? (
        <p role="alert" className="rounded-lg bg-bad/15 px-4 py-3 text-sm font-semibold text-bad">
          {googleProblem}
        </p>
      ) : null}
      <GoogleSignIn nextPath={nextPath} />
      {options?.emailSignIn === false ? null : (
        <EmailStep
          defaultEmail={signIn.email}
          problem={signIn.problem}
          isBusy={signIn.isBusy}
          onSubmit={signIn.sendCode}
        />
      )}
    </div>
  );
}
