import type { AdminModule } from "@/core/navigation";
import { HomeRowsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const homeRowsModule: AdminModule = {
  name: "home-rows",
  capability: "manageHomeRows",
  routes: [
    {
      path: APP_ROUTES.homeRows,
      lazy: async () => ({ Component: (await import("./pages/HomeRowsPage")).HomeRowsPage }),
    },
  ],
  navigation: [{ label: "Home rows", path: APP_ROUTES.homeRows, icon: HomeRowsIcon, group: "content" }],
};
