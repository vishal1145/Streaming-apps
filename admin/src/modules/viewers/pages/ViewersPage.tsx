import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { ViewerTable } from "../components/ViewerTable";
import { useViewers } from "../queries/useViewers";

export function ViewersPage() {
  const viewersQuery = useViewers();

  return (
    <PageColumns>
      <PageHeader
        title="Viewers"
        description="People who have signed in. Guests watch without an account and are not listed here."
      />
      <QueryStateView query={viewersQuery}>{(viewers) => <ViewerTable viewers={viewers} />}</QueryStateView>
    </PageColumns>
  );
}
