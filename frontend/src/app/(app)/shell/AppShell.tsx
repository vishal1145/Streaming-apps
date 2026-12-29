"use client";

import { useSession } from "@/core/auth";
import type { RootLayoutProps } from "../../types/props";
import { ShellSkeleton } from "./ShellSkeleton";
import { ViewerShell } from "./ViewerShell";
import { VisitorShell } from "./VisitorShell";

export function AppShell({ children }: RootLayoutProps) {
  const { status } = useSession();

  if (status === "checking") return <ShellSkeleton />;
  return status === "signedIn" ? <ViewerShell>{children}</ViewerShell> : <VisitorShell>{children}</VisitorShell>;
}
