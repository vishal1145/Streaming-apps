import { NavLink } from "react-router";
import { MoreIcon } from "@/shared/components/icons/navigationIcons";
import { useDisclosure } from "@/shared/hooks/useDisclosure";
import { classNames } from "@/shared/lib/classNames";
import { PhoneMenu } from "./PhoneMenu";
import type { PhoneBarProps } from "./types/props";

const _HOME_PATH = "/";
const _TAB_CLASS =
  "relative flex min-h-13 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold";

export function PhoneBar({ entries, badges, user }: PhoneBarProps) {
  const menu = useDisclosure();
  const barEntries = entries.filter((entry) => entry.isOnPhoneBar);
  const menuEntries = entries.filter((entry) => !entry.isOnPhoneBar);

  return (
    <>
      <nav aria-label="Main, phone" className="grid grid-cols-5 gap-0.5 rounded-2xl bg-panel p-1 md:hidden">
        {barEntries.map((entry) => (
          <NavLink
            key={entry.path}
            to={entry.path}
            end={entry.path === _HOME_PATH}
            className={({ isActive }) => classNames(_TAB_CLASS, isActive ? "bg-tile text-strong" : "text-soft")}
          >
            <entry.icon className="size-5" />
            {entry.label}
            {badges[entry.path] ? (
              <span className="absolute top-1 left-1/2 ml-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent text-xs font-extrabold text-ink-950">
                {badges[entry.path]}
              </span>
            ) : null}
          </NavLink>
        ))}
        <button type="button" aria-expanded={menu.isOpen} className={`${_TAB_CLASS} text-soft`} onClick={menu.open}>
          <MoreIcon className="size-5" />
          More
        </button>
      </nav>
      {menu.isOpen ? <PhoneMenu entries={menuEntries} user={user} onClose={menu.close} /> : null}
    </>
  );
}
