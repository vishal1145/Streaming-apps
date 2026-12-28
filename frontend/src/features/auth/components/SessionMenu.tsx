"use client";

import { useSession } from "@/core/auth";
import { Skeleton } from "@/shared/components/ui/Skeleton";
import { AccountMenu } from "./AccountMenu";
import { GuestLinks } from "./GuestLinks";

export function SessionMenu() {
  const session = useSession();

  if (session.status === "checking") return <Skeleton className="h-9 w-40 rounded-full" />;

  return session.status === "signedIn" ? <AccountMenu viewer={session.viewer} /> : <GuestLinks />;
}
