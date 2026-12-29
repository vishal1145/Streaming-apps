import type { ReactNode } from "react";
import type { Capability } from "@/core/rbac";
import type { JumpTarget } from "./shell";

export type AppProvidersProps = Readonly<{ children: ReactNode }>;

export type RequireSignedInProps = Readonly<{ children: ReactNode }>;

export type RequireCapabilityProps = Readonly<{ capability: Capability; children: ReactNode }>;

export type JumpTargetPictureProps = Readonly<{ target: JumpTarget }>;

export type JumpResultsProps = Readonly<{
  searchText: string;
  targets: readonly JumpTarget[];
  onJump: (path: string) => void;
}>;
