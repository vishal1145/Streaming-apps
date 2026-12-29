import { Outlet } from "react-router";
import { useSessionStore } from "@/core/auth/sessionStore";
import { listNavigation } from "@/core/navigation/listNavigation";
import { Dock } from "./Dock";
import { PhoneBar } from "./PhoneBar";
import { TopBar } from "./TopBar";
import type { AdminShellProps } from "./types/props";

export function AdminShell({ adminModules, slots }: AdminShellProps) {
  const user = useSessionStore((session) => session.user);
  if (user === null) return null;

  const entries = listNavigation(adminModules, user.role);

  return (
    <div className="app-backdrop grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-1.5 p-1.5 text-strong md:gap-2 md:p-2">
      <TopBar user={user} search={slots.search} />
      <div className="grid min-h-0 gap-2 md:grid-cols-[4.5rem_minmax(0,1fr)]">
        <Dock entries={entries} badges={slots.badges} />
        <Outlet />
      </div>
      <footer aria-label="Converting now">{slots.statusBar}</footer>
      <PhoneBar entries={entries} badges={slots.badges} user={user} />
    </div>
  );
}
