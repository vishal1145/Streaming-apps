import type { AdminModule } from "@/core/navigation";
import { JobsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const jobsModule: AdminModule = {
  name: "jobs",
  capability: "viewJobs",
  routes: [{ path: APP_ROUTES.jobs, lazy: async () => ({ Component: (await import("./pages/JobsPage")).JobsPage }) }],
  navigation: [{ label: "Jobs", path: APP_ROUTES.jobs, icon: JobsIcon, group: "operations" }],
};
