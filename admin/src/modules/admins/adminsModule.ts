import type { AdminModule } from "@/core/navigation";
import { AdminsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const adminsModule: AdminModule = {
  name: "admins",
  capability: "manageAdmins",
  routes: [
    { path: APP_ROUTES.admins, lazy: async () => ({ Component: (await import("./pages/AdminsPage")).AdminsPage }) },
  ],
  navigation: [{ label: "Admins", path: APP_ROUTES.admins, icon: AdminsIcon, group: "studio" }],
};
