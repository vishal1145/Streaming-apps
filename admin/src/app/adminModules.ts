import type { AdminModule } from "@/core/navigation";
import { authModule } from "@/modules/auth";
import { dashboardModule } from "@/modules/dashboard";

export const PUBLIC_MODULES: readonly AdminModule[] = [authModule];

export const ADMIN_MODULES: readonly AdminModule[] = [dashboardModule];
