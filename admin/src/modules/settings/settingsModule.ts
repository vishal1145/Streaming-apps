import type { AdminModule } from "@/core/navigation";
import { SettingsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const settingsModule: AdminModule = {
  name: "settings",
  capability: "manageSettings",
  routes: [
    {
      path: APP_ROUTES.settings,
      lazy: async () => ({ Component: (await import("./pages/SettingsPage")).SettingsPage }),
    },
  ],
  navigation: [{ label: "Settings", path: APP_ROUTES.settings, icon: SettingsIcon, group: "studio" }],
};
