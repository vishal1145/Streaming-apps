import { environment } from "@/core/config";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

const _GOOGLE_START_URL = `${environment.apiBaseUrl}/auth/google/start`;

export function googleStartAddressFor(nextPath: string | undefined): string {
  const staysOnHome = nextPath === undefined || nextPath === APP_ROUTES.home;
  return staysOnHome ? _GOOGLE_START_URL : `${_GOOGLE_START_URL}?next=${encodeURIComponent(nextPath)}`;
}
