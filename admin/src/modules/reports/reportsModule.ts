import type { AdminModule } from "@/core/navigation";
import { ReportsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const reportsModule: AdminModule = {
  name: "reports",
  capability: "viewReports",
  routes: [
    { path: APP_ROUTES.reports, lazy: async () => ({ Component: (await import("./pages/ReportsPage")).ReportsPage }) },
  ],
  navigation: [{ label: "Reports", path: APP_ROUTES.reports, icon: ReportsIcon, group: "operations" }],
};
