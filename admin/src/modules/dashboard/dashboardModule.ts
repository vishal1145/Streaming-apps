import type { AdminModule } from "@/core/navigation";
import { TodayIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const dashboardModule: AdminModule = {
  name: "dashboard",
  routes: [
    {
      path: APP_ROUTES.dashboard,
      lazy: async () => ({ Component: (await import("./pages/DashboardPage")).DashboardPage }),
    },
  ],
  navigation: [{ label: "Today", path: APP_ROUTES.dashboard, icon: TodayIcon, group: "overview", isOnPhoneBar: true }],
};
