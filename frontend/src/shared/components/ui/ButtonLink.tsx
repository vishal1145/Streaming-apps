import Link from "next/link";
import { buttonClass } from "@/shared/lib/buttonClass";
import type { ButtonLinkProps } from "@/shared/types";

export function ButtonLink({
  href,
  leavesTheApp = false,
  tone,
  size,
  isFullWidth,
  className,
  children,
}: ButtonLinkProps) {
  const look = buttonClass({ tone, size, isFullWidth, className });

  if (leavesTheApp) {
    return (
      <a href={href} className={look}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={look}>
      {children}
    </Link>
  );
}
