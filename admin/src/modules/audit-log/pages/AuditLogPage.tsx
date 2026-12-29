import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { AuditDays } from "../components/AuditDays";
import { useAuditLog } from "../queries/useAuditLog";

export function AuditLogPage() {
  const auditLogQuery = useAuditLog();

  return (
    <PageColumns>
      <PageHeader title="Audit log" description="Every change made here, and who made it." />
      <QueryStateView query={auditLogQuery}>{(entries) => <AuditDays entries={entries} />}</QueryStateView>
    </PageColumns>
  );
}
