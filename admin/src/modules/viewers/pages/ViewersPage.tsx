import { useState } from "react";
import { Pager } from "@/shared/components/data/Pager";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { SearchField } from "@/shared/components/form/SearchField";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { useDebouncedValue } from "@/shared/hooks/useDebouncedValue";
import { ViewerTable } from "../components/ViewerTable";
import { useViewers } from "../queries/useViewers";

const _FIRST_PAGE = 1;
const _WAIT_WHILE_TYPING_MS = 300;

export function ViewersPage() {
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(_FIRST_PAGE);
  const viewersQuery = useViewers({ search: useDebouncedValue(searchText, _WAIT_WHILE_TYPING_MS), page });

  function searchFor(typed: string) {
    setSearchText(typed);
    setPage(_FIRST_PAGE);
  }

  return (
    <PageColumns>
      <PageHeader
        title="Viewers"
        description="People who have signed in. Guests watch without an account and are not listed here."
      />
      <SearchField
        label="Search viewers"
        placeholder="Name or email"
        value={searchText}
        onValueChange={searchFor}
        className="mb-5 max-w-sm"
      />
      <QueryStateView query={viewersQuery}>
        {(viewerPage) => (
          <>
            <ViewerTable viewers={viewerPage.data} />
            <Pager page={page} pageCount={viewerPage.page.totalPages} onGoToPage={setPage} />
          </>
        )}
      </QueryStateView>
    </PageColumns>
  );
}
