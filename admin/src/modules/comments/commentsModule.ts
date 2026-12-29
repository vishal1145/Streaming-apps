import type { AdminModule } from "@/core/navigation";
import { CommentsIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const commentsModule: AdminModule = {
  name: "comments",
  capability: "moderateComments",
  routes: [
    {
      path: APP_ROUTES.comments,
      lazy: async () => ({ Component: (await import("./pages/CommentsPage")).CommentsPage }),
    },
  ],
  navigation: [
    { label: "Comments", path: APP_ROUTES.comments, icon: CommentsIcon, group: "people", isOnPhoneBar: true },
  ],
};
