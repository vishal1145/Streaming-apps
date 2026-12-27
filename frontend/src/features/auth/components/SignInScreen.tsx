"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { SignInScreenProps } from "../types/props";
import { SignInPanel } from "./SignInPanel";

const _WORDMARK_WIDTH = 96;
const _WORDMARK_HEIGHT = 33;

export function SignInScreen({ problemCode }: SignInScreenProps) {
  const router = useRouter();

  return (
    <main className="grid min-h-full place-items-center p-6">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Image
          src="/brand/kissa-wordmark-white.svg"
          alt="Kissa Originals"
          width={_WORDMARK_WIDTH}
          height={_WORDMARK_HEIGHT}
          unoptimized
          className="light:hidden"
        />
        <Image
          src="/brand/kissa-wordmark-black.svg"
          alt="Kissa Originals"
          width={_WORDMARK_WIDTH}
          height={_WORDMARK_HEIGHT}
          unoptimized
          className="hidden light:block"
        />
        <div>
          <h1 className="font-display text-5xl uppercase">Sign up to start watching</h1>
          <p className="mt-3 text-soft">
            Free, with no card. We mail you a code each time, so there is no password to remember.
          </p>
        </div>
        <SignInPanel onSignedIn={() => router.replace(APP_ROUTES.home)} problemCode={problemCode} />
      </div>
    </main>
  );
}
