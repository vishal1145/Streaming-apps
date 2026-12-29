import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export function SignUpBanner() {
  return (
    <aside
      aria-label="Sign up"
      className="sign-up-banner flex items-center gap-4 rounded-xl py-2.5 pr-3 pl-3.5 sm:py-3 sm:pr-4 sm:pl-5"
    >
      <div className="mr-auto">
        <b className="block text-sm font-extrabold">Preview of Kissa</b>
        <p className="font-semibold max-sm:hidden">
          Sign up to watch every film and series in full. It is free, and no card is needed.
        </p>
      </div>
      <ButtonLink href={APP_ROUTES.signIn}>Sign up free</ButtonLink>
    </aside>
  );
}
