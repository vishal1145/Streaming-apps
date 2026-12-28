import Link from "next/link";
import { ThemeToggle } from "@/core/theme";
import { SessionMenu } from "@/features/auth";
import { Wordmark } from "@/shared/components/ui/Wordmark";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
      <Link
        href={APP_ROUTES.home}
        aria-label="Kissa Originals home"
        className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Wordmark />
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <SessionMenu />
      </div>
    </header>
  );
}
