import type { AdminModule } from "@/core/navigation";
import { DashboardIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { DASHBOARD_ROUTES } from "./routes";

export const dashboardModule: AdminModule = {
  name: "dashboard",
  routes: DASHBOARD_ROUTES,
  navigation: [{ label: "Dashboard", path: APP_ROUTES.dashboard, icon: DashboardIcon }],
};
