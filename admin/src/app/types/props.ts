import type { ReactNode } from "react";
import type { Capability } from "@/core/rbac";

export type AppProvidersProps = Readonly<{ children: ReactNode }>;

export type RequireSignedInProps = Readonly<{ children: ReactNode }>;

export type RequireCapabilityProps = Readonly<{ capability: Capability; children: ReactNode }>;
