import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export function GuestLinks() {
  return (
    <nav aria-label="Account" className="flex items-center gap-1">
      <ButtonLink href={APP_ROUTES.signIn} tone="ghost" size="sm">
        Sign up
      </ButtonLink>
      <ButtonLink href={APP_ROUTES.signIn} size="sm">
        Log in
      </ButtonLink>
    </nav>
  );
}
