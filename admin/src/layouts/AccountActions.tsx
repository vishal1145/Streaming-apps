import { useMutation } from "@tanstack/react-query";
import { signOut } from "@/core/auth/signOut";
import { useTheme } from "@/core/theme/useTheme";
import { MoonIcon, SignOutIcon, SunIcon } from "@/shared/components/icons/shellIcons";
import type { AccountActionsProps } from "./types/props";

const _ROLE_LABEL = { VIEWER: "Viewer", ADMIN: "Admin", SUPER_ADMIN: "Super admin" };
const _ACTION_CLASS =
  "flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left font-semibold hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50";

export function AccountActions({ user }: AccountActionsProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const signOutAction = useMutation({ mutationFn: signOut });

  return (
    <>
      <p className="px-3 pt-2 pb-1">
        <span className="block truncate font-bold">{user.displayName}</span>
        <span className="block text-sm text-soft">{_ROLE_LABEL[user.role]}</span>
      </p>
      <button type="button" className={_ACTION_CLASS} onClick={toggle}>
        {isDark ? <SunIcon /> : <MoonIcon />}
        {isDark ? "White theme" : "Dark theme"}
      </button>
      <button
        type="button"
        className={_ACTION_CLASS}
        disabled={signOutAction.isPending}
        onClick={() => signOutAction.mutate()}
      >
        <SignOutIcon />
        Sign out
      </button>
    </>
  );
}
