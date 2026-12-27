import { Outlet } from "react-router";
import { useSessionStore } from "@/core/auth/sessionStore";
import { listNavigation } from "@/core/navigation/listNavigation";
import { Rail } from "./Rail";
import { RAIL_COLLAPSED_PX, RAIL_OPEN_PX } from "./railSizes";
import { ShellHeader } from "./ShellHeader";
import type { AdminShellProps } from "./types/props";
import { useRail } from "./useRail";

export function AdminShell({ adminModules }: AdminShellProps) {
  const user = useSessionStore((session) => session.user);
  const rail = useRail();
  const entries = listNavigation(adminModules, user?.role ?? null);

  return (
    <div className="app-backdrop flex h-full text-zinc-700 dark:text-zinc-300">
      {rail.isMobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-zinc-900/50 md:hidden"
          aria-hidden="true"
          onClick={() => rail.setIsMobileOpen(false)}
        />
      ) : null}
      <div
        className="hidden shrink-0 transition-[width] duration-200 ease-out md:block"
        style={{ width: rail.isPinned ? RAIL_OPEN_PX : RAIL_COLLAPSED_PX }}
        aria-hidden="true"
      />
      <Rail rail={rail} entries={entries} user={user} />
      <div className="flex min-w-0 flex-1 flex-col">
        <ShellHeader onOpenMenu={() => rail.setIsMobileOpen(true)} />
        <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
