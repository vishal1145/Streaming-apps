import { useState } from "react";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { ReportView } from "../components/ReportView";
import { useReport } from "../queries/useReport";
import type { ReportRange } from "../types/report";

export function ReportsPage() {
  const [range, setRange] = useState<ReportRange>("30");
  const reportQuery = useReport(range);

  return (
    <PageColumns>
      <PageHeader
        title="Reports"
        description="Who is watching, what, and where. Guests are counted. No IP addresses are kept."
        actions={
          <ChipGroup
            label="Period"
            selected={range}
            onSelect={setRange}
            options={[
              { value: "7", label: "7 days" },
              { value: "30", label: "30 days" },
              { value: "90", label: "90 days" },
            ]}
          />
        }
      />
      <QueryStateView query={reportQuery}>{(report) => <ReportView report={report} range={range} />}</QueryStateView>
    </PageColumns>
  );
}
