import type { RootLayoutProps } from "../types/props";
import { AppShell } from "./shell/AppShell";

export default function AppLayout({ children }: RootLayoutProps) {
  return <AppShell>{children}</AppShell>;
}
