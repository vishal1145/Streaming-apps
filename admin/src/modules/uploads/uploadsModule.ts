import type { AdminModule } from "@/core/navigation";
import { UploadsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const uploadsModule: AdminModule = {
  name: "uploads",
  capability: "manageUploads",
  routes: [
    { path: APP_ROUTES.uploads, lazy: async () => ({ Component: (await import("./pages/UploadsPage")).UploadsPage }) },
  ],
  navigation: [{ label: "Uploads", path: APP_ROUTES.uploads, icon: UploadsIcon, group: "content", isOnPhoneBar: true }],
};
