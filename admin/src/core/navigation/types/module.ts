import type { ComponentType, ReactNode } from "react";
import type { RouteObject } from "react-router";
import type { Capability } from "@/core/rbac/types/access";

export type IconProps = Readonly<{ className?: string }>;

export type NavigationGroup = "overview" | "content" | "people" | "operations" | "studio";

export type NavigationEntry = Readonly<{
  label: string;
  path: string;
  icon: ComponentType<IconProps>;
  group: NavigationGroup;
  isOnPhoneBar?: boolean;
  capability?: Capability;
}>;

export type AdminModule = Readonly<{
  name: string;
  routes: readonly RouteObject[];
  capability?: Capability;
  navigation?: readonly NavigationEntry[];
}>;

export type BadgeByPath = Readonly<Record<string, number>>;

export type ShellSlots = Readonly<{ search: ReactNode; statusBar: ReactNode; badges: BadgeByPath }>;
