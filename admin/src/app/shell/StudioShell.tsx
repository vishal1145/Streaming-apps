import { ConvertingBar } from "@/entities/upload";
import { AdminShell } from "@/layouts/AdminShell";
import { useReportedCount } from "@/modules/comments";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { ADMIN_MODULES } from "../adminModules";
import { JumpSearch } from "./JumpSearch";

export function StudioShell() {
  const reportedCount = useReportedCount();

  return (
    <AdminShell
      adminModules={ADMIN_MODULES}
      slots={{
        search: <JumpSearch />,
        statusBar: <ConvertingBar />,
        badges: { [APP_ROUTES.comments]: reportedCount },
      }}
    />
  );
}
