import { Link } from "react-router";
import { AccountActions } from "./AccountActions";
import type { PhoneMenuProps } from "./types/props";

export function PhoneMenu({ entries, user, onClose }: PhoneMenuProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/55 p-1.5 md:hidden">
      <button type="button" aria-label="Close the menu" className="absolute inset-0" onClick={onClose} />
      <div className="relative max-h-4/5 w-full overflow-auto rounded-2xl bg-raised p-2">
        {entries.map((entry) => (
          <Link
            key={entry.path}
            to={entry.path}
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 font-semibold hover:bg-tile"
          >
            <entry.icon className="size-5" />
            {entry.label}
          </Link>
        ))}
        <AccountActions user={user} />
      </div>
    </div>
  );
}
