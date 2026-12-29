import type { AdminModule } from "@/core/navigation";
import { ViewersIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const viewersModule: AdminModule = {
  name: "viewers",
  capability: "manageViewers",
  routes: [
    { path: APP_ROUTES.viewers, lazy: async () => ({ Component: (await import("./pages/ViewersPage")).ViewersPage }) },
  ],
  navigation: [{ label: "Viewers", path: APP_ROUTES.viewers, icon: ViewersIcon, group: "people" }],
};
