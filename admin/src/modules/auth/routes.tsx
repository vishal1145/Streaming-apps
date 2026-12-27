import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";
import { Skeleton } from "@/shared/components/feedback/Skeleton";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

const _SignInPage = lazy(async function loadSignInPage() {
  const page = await import("./pages/SignInPage");
  return { default: page.SignInPage };
});

export const AUTH_ROUTES: RouteObject[] = [
  {
    path: APP_ROUTES.signIn,
    element: (
      <Suspense fallback={<Skeleton className="m-6 h-72" />}>
        <_SignInPage />
      </Suspense>
    ),
  },
];
