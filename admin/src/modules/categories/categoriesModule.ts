import type { AdminModule } from "@/core/navigation";
import { CategoriesIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const categoriesModule: AdminModule = {
  name: "categories",
  capability: "manageCategories",
  routes: [
    {
      path: APP_ROUTES.categories,
      lazy: async () => ({ Component: (await import("./pages/CategoriesPage")).CategoriesPage }),
    },
  ],
  navigation: [{ label: "Categories", path: APP_ROUTES.categories, icon: CategoriesIcon, group: "content" }],
};
