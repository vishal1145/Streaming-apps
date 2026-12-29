import type { AdminModule } from "@/core/navigation";
import { AuditLogIcon } from "@/shared/components/icons/navigationIcons";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

export const auditLogModule: AdminModule = {
  name: "audit-log",
  capability: "viewAuditLog",
  routes: [
    {
      path: APP_ROUTES.auditLog,
      lazy: async () => ({ Component: (await import("./pages/AuditLogPage")).AuditLogPage }),
    },
  ],
  navigation: [{ label: "Audit log", path: APP_ROUTES.auditLog, icon: AuditLogIcon, group: "operations" }],
};
