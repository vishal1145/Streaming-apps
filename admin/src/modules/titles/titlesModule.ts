import type { AdminModule } from "@/core/navigation";
import { TitlesIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const titlesModule: AdminModule = {
  name: "titles",
  capability: "manageTitles",
  routes: [
    { path: APP_ROUTES.titles, lazy: async () => ({ Component: (await import("./pages/TitlesPage")).TitlesPage }) },
    { path: APP_ROUTES.title, lazy: async () => ({ Component: (await import("./pages/TitlePage")).TitlePage }) },
  ],
  navigation: [{ label: "Titles", path: APP_ROUTES.titles, icon: TitlesIcon, group: "content", isOnPhoneBar: true }],
};
