import type { AdminModule } from "@/core/navigation";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const authModule: AdminModule = {
  name: "auth",
  routes: [
    {
      path: APP_ROUTES.signIn,
      lazy: async () => ({ Component: (await import("./pages/SignInPage")).SignInPage }),
    },
  ],
};
