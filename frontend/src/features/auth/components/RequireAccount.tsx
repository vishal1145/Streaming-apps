"use client";

import { usePathname } from "next/navigation";
import { useSession } from "@/core/auth";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { useRedirectWhen } from "../hooks/useRedirectWhen";
import { signInAddressFor } from "../lib/signInAddress";
import { CHECKING_ACCOUNT_TEXT } from "../lib/signInTexts";
import type { RequireAccountProps } from "../types/props";

export function RequireAccount({ children }: RequireAccountProps) {
  const { status } = useSession();
  const pathname = usePathname();
  useRedirectWhen(status === "guest", signInAddressFor(pathname));

  return status === "signedIn" ? <>{children}</> : <PageMessage text={CHECKING_ACCOUNT_TEXT} />;
}
