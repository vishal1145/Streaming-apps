import type { SignedInUser } from "@/core/auth/types/session";
import type { AdminModule, BadgeByPath, NavigationEntry, ShellSlots } from "@/core/navigation/types/module";

export type AdminShellProps = Readonly<{ adminModules: readonly AdminModule[]; slots: ShellSlots }>;

export type NavigationProps = Readonly<{ entries: readonly NavigationEntry[]; badges: BadgeByPath }>;

export type DockLinkProps = Readonly<{ entry: NavigationEntry; badge?: number }>;

export type TopBarProps = Readonly<{ user: SignedInUser; search: ShellSlots["search"] }>;

export type AccountMenuProps = Readonly<{ user: SignedInUser }>;

export type AccountActionsProps = Readonly<{ user: SignedInUser }>;

export type PhoneBarProps = NavigationProps & AccountActionsProps;

export type PhoneMenuProps = Readonly<{
  entries: readonly NavigationEntry[];
  user: SignedInUser;
  onClose: () => void;
}>;
