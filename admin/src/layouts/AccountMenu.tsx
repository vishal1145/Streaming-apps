import { useRef } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { Avatar } from "@/shared/components/ui/Avatar";
import { useDisclosure } from "@/shared/hooks/useDisclosure";
import { AccountActions } from "./AccountActions";
import type { AccountMenuProps } from "./types/props";

export function AccountMenu({ user }: AccountMenuProps) {
  const menu = useDisclosure();
  const openButton = useRef<HTMLButtonElement>(null);

  function closeWhenFocusLeaves(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) menu.close();
  }

  function closeOnEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape") return;
    menu.close();
    openButton.current?.focus();
  }

  return (
    <div className="relative" onBlur={closeWhenFocusLeaves} onKeyDown={closeOnEscape}>
      <button
        ref={openButton}
        type="button"
        aria-label={`Account of ${user.displayName}`}
        aria-expanded={menu.isOpen}
        onClick={menu.toggle}
        className="block cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Avatar name={user.displayName} />
      </button>
      {menu.isOpen ? (
        <div className="absolute top-12 right-0 z-60 w-60 rounded-2xl bg-raised p-1.5 shadow-2xl">
          <AccountActions user={user} />
        </div>
      ) : null}
    </div>
  );
}
