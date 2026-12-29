import Link from "next/link";
import { classNames } from "@/shared/lib/classNames";
import type { RailLinkProps } from "../../types/props";

export function RailLink({ href, name, isCurrent = false, children }: RailLinkProps) {
  return (
    <Link
      href={href}
      aria-label={name}
      aria-current={isCurrent ? "page" : undefined}
      className={classNames(
        "group/rail relative grid size-11 place-items-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-accent",
        isCurrent ? "bg-tile text-strong" : "text-soft hover:text-strong",
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-14.5 z-40 rounded-lg bg-raised px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-strong opacity-0 transition-opacity group-hover/rail:opacity-100 group-focus-visible/rail:opacity-100"
      >
        {name}
      </span>
    </Link>
  );
}
