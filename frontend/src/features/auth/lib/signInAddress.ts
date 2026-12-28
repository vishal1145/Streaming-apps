import { APP_ROUTES } from "@/shared/constants/appRoutes";

export function signInAddressFor(nextPath: string): string {
  return nextPath === APP_ROUTES.home ? APP_ROUTES.signIn : `${APP_ROUTES.signIn}?next=${encodeURIComponent(nextPath)}`;
}
