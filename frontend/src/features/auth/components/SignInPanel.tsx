"use client";

import { useState } from "react";
import { readSignInProblem } from "../lib/signInProblems";
import type { SignInPanelProps } from "../types/props";
import { CodeStep } from "./CodeStep";
import { EmailStep } from "./EmailStep";
import { GoogleSignIn } from "./GoogleSignIn";

export function SignInPanel({ onSignedIn, problemCode }: SignInPanelProps) {
  const [emailWithCode, setEmailWithCode] = useState<string | null>(null);
  const problem = readSignInProblem(problemCode);

  if (emailWithCode !== null) {
    return <CodeStep email={emailWithCode} onSignedIn={onSignedIn} onUseAnotherEmail={() => setEmailWithCode(null)} />;
  }

  return (
    <div className="flex flex-col gap-5">
      {problem ? (
        <p role="alert" className="rounded-lg bg-bad/15 px-4 py-3 text-sm font-semibold text-bad">
          {problem}
        </p>
      ) : null}
      <GoogleSignIn />
      <EmailStep onCodeSent={setEmailWithCode} />
    </div>
  );
}
