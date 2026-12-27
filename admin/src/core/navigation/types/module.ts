import type { ComponentType } from "react";
import type { RouteObject } from "react-router";
import type { Capability } from "@/core/rbac/types/access";

export type IconProps = Readonly<{ className?: string }>;

export type NavigationEntry = Readonly<{
  label: string;
  path: string;
  icon: ComponentType<IconProps>;
  capability?: Capability;
}>;

export type AdminModule = Readonly<{
  name: string;
  routes: readonly RouteObject[];
  capability?: Capability;
  navigation?: readonly NavigationEntry[];
}>;
