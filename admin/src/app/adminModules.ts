import type { AdminModule } from "@/core/navigation";
import { adminsModule } from "@/modules/admins";
import { auditLogModule } from "@/modules/audit-log";
import { authModule } from "@/modules/auth";
import { categoriesModule } from "@/modules/categories";
import { commentsModule } from "@/modules/comments";
import { dashboardModule } from "@/modules/dashboard";
import { homeRowsModule } from "@/modules/home-rows";
import { jobsModule } from "@/modules/jobs";
import { reportsModule } from "@/modules/reports";
import { settingsModule } from "@/modules/settings";
import { titlesModule } from "@/modules/titles";
import { uploadsModule } from "@/modules/uploads";
import { viewersModule } from "@/modules/viewers";

export const PUBLIC_MODULES: readonly AdminModule[] = [authModule];

export const ADMIN_MODULES: readonly AdminModule[] = [
  dashboardModule,
  titlesModule,
  uploadsModule,
  categoriesModule,
  homeRowsModule,
  commentsModule,
  viewersModule,
  reportsModule,
  jobsModule,
  auditLogModule,
  adminsModule,
  settingsModule,
];
