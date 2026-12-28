import type { RootLayoutProps } from "../types/props";
import { AppHeader } from "./AppHeader";

export default function AppLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <div className="flex-1 px-4 pb-10 sm:px-6">{children}</div>
    </div>
  );
}
