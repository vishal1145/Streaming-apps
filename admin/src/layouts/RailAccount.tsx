import { useMutation } from "@tanstack/react-query";
import { signOut } from "@/core/auth/signOut";
import { SignOutIcon } from "@/shared/components/icons/shellIcons";
import { readInitials } from "@/shared/lib/readInitials";
import { RailLabel } from "./RailLabel";
import type { RailAccountProps } from "./types/props";

const _ROLE_LABEL = { VIEWER: "Viewer", ADMIN: "Admin", SUPER_ADMIN: "Super admin" };

export function RailAccount({ user }: RailAccountProps) {
  const signOutAction = useMutation({ mutationFn: signOut });

  return (
    <div className="border-t border-zinc-200 p-2.5 dark:border-white/6">
      <div className="flex items-center gap-3 rounded-xl p-2">
        <span
          title={user.displayName}
          className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-ink-950"
        >
          {readInitials(user.displayName)}
        </span>
        <RailLabel className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-200">{user.displayName}</span>
          <span className="text-[11px] text-zinc-500">{_ROLE_LABEL[user.role]}</span>
        </RailLabel>
        <button
          type="button"
          title="Sign out"
          aria-label="Sign out"
          onClick={() => signOutAction.mutate()}
          disabled={signOutAction.isPending}
          className="grid size-8 shrink-0 place-items-center rounded-lg text-zinc-500 opacity-0 transition group-[.rail-open]/rail:opacity-100 hover:bg-rose-500/10 hover:text-rose-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 disabled:opacity-50"
        >
          <SignOutIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
