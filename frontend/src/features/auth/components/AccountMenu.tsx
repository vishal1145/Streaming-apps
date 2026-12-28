"use client";

import Link from "next/link";
import { useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { useSignOut } from "../mutations/useSignOut";
import type { AccountMenuProps } from "../types/props";

export function AccountMenu({ viewer }: AccountMenuProps) {
  const signOutAction = useSignOut();
  const [isOpen, setIsOpen] = useState(false);

  function closeWhenFocusLeaves(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  }

  function closeOnEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") setIsOpen(false);
  }

  return (
    <div className="relative" onBlur={closeWhenFocusLeaves} onKeyDown={closeOnEscape}>
      <button
        type="button"
        aria-label={`Account of ${viewer.displayName}`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Avatar name={viewer.displayName} className="size-10" />
      </button>
      {isOpen ? (
        <div className="absolute top-12 right-0 z-40 flex w-64 flex-col gap-3 rounded-2xl bg-raised p-4 shadow-2xl">
          <div>
            <p className="truncate font-bold">{viewer.displayName}</p>
            <p className="truncate text-sm text-soft">{viewer.email}</p>
          </div>
          <Link
            href={APP_ROUTES.myList}
            onClick={() => setIsOpen(false)}
            className="rounded-lg py-1 text-sm font-semibold hover:underline"
          >
            My list
          </Link>
          <Button
            type="button"
            tone="quiet"
            size="sm"
            isBusy={signOutAction.isPending}
            onClick={() => signOutAction.mutate()}
          >
            Sign out
          </Button>
        </div>
      ) : null}
    </div>
  );
}
