"use client";

import { useSession } from "@/core/auth";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { useRedirectWhen } from "../hooks/useRedirectWhen";
import { CHECKING_ACCOUNT_TEXT } from "../lib/signInTexts";
import type { RequireGuestProps } from "../types/props";

export function RequireGuest({ leaveTo, children }: RequireGuestProps) {
  const { status } = useSession();
  useRedirectWhen(status === "signedIn", leaveTo);

  return status === "guest" ? <>{children}</> : <PageMessage text={CHECKING_ACCOUNT_TEXT} />;
}
