import { Link } from "react-router";
import { AccountMenu } from "./AccountMenu";
import { ThemeButton } from "./ThemeButton";
import type { TopBarProps } from "./types/props";

const _HOME_PATH = "/";

export function TopBar({ user, search }: TopBarProps) {
  return (
    <header className="grid h-12 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-1 md:grid-cols-[1fr_minmax(0,32.5rem)_1fr]">
      <Link to={_HOME_PATH} aria-label="Kissa Studio, go to Today" className="flex items-center gap-2.5">
        <img src="/kissa-app-icon.svg" alt="" className="size-8.5 rounded-lg" />
        <span className="hidden text-lg font-extrabold md:inline">Kissa</span>
        <span className="hidden text-xs font-semibold tracking-[0.28em] text-soft uppercase md:inline">Studio</span>
      </Link>
      {search}
      <div className="flex items-center justify-end gap-2">
        <span
          title="Every name and number here is made up"
          className="hidden rounded-md border border-dashed border-line px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-soft lg:inline"
        >
          Sample data
        </span>
        <ThemeButton className="hidden md:grid" />
        <AccountMenu user={user} />
      </div>
    </header>
  );
}
