import { useSessionStore } from "@/core/auth";
import { listNavigation } from "@/core/navigation";
import { KIND_LABEL, STATUS_LABEL, useTitles } from "@/entities/title";
import { titlePath } from "@/shared/constants/appRoutes";
import { ADMIN_MODULES } from "../adminModules";
import type { JumpTarget } from "../types/shell";

const _MOST_TITLES = 5;
const _MOST_PAGES = 3;

export function useJumpTargets(searchText: string): JumpTarget[] {
  const role = useSessionStore((session) => session.user?.role ?? null);
  const { data: titles = [] } = useTitles();
  const needle = searchText.trim().toLowerCase();
  if (needle.length === 0) return [];

  const matchingTitles = titles
    .filter((title) => title.name.toLowerCase().includes(needle))
    .slice(0, _MOST_TITLES)
    .map((title) => ({
      name: title.name,
      note: `${KIND_LABEL[title.kind]} · ${STATUS_LABEL[title.status]}`,
      path: titlePath(title.id),
      imageUrl: title.backdropUrl,
    }));

  const matchingPages = listNavigation(ADMIN_MODULES, role)
    .filter((entry) => entry.label.toLowerCase().includes(needle))
    .slice(0, _MOST_PAGES)
    .map((entry) => ({ name: entry.label, note: "Page", path: entry.path, icon: entry.icon }));

  return [...matchingTitles, ...matchingPages];
}
