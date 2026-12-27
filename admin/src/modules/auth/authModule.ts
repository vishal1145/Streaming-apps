import type { AdminModule } from "@/core/navigation";
import { AUTH_ROUTES } from "./routes";

export const authModule: AdminModule = {
  name: "auth",
  routes: AUTH_ROUTES,
};
