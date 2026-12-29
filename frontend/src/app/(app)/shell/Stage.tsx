"use client";

import { usePathname } from "next/navigation";
import type { RootLayoutProps } from "../../types/props";

export function Stage({ children }: RootLayoutProps) {
  const pathname = usePathname();

  return (
    <main
      key={pathname}
      className="stage-glow slim-scroll min-w-0 overflow-y-auto rounded-2xl px-3 pt-4 pb-8 sm:px-6.5 sm:pt-5.5 sm:pb-10"
    >
      {children}
    </main>
  );
}
