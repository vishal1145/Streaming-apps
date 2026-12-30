import { Wordmark } from "@/shared/components/ui/Wordmark";
import type { SignInScreenProps } from "../types/props";
import { SignInForm } from "./SignInForm";

export function SignInScreen({ problemCode, nextPath }: SignInScreenProps) {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Wordmark />
        <div>
          <h1 className="font-display text-5xl uppercase">Sign up to start watching</h1>
          <p className="mt-3 text-soft">
            Free, with no card. We mail you a code each time, so there is no password to remember.
          </p>
        </div>
        <SignInForm problemCode={problemCode} nextPath={nextPath} />
      </div>
    </main>
  );
}
