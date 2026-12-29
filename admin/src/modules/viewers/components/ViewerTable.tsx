import { DataTable } from "@/shared/components/data/DataTable";
import { Pager } from "@/shared/components/data/Pager";
import { SearchField } from "@/shared/components/form/SearchField";
import { PersonText } from "@/shared/components/ui/PersonText";
import { StatusText } from "@/shared/components/ui/StatusText";
import { useListSearch } from "@/shared/hooks/useListSearch";
import { usePaging } from "@/shared/hooks/usePaging";
import { formatDate, formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import type { TableColumn } from "@/shared/types";
import type { ViewerTableProps } from "../types/props";
import type { Viewer } from "../types/viewer";
import { BlockButton } from "./BlockButton";

const _ROWS_PER_PAGE = 20;

const _COLUMNS: TableColumn<Viewer>[] = [
  { key: "name", header: "Viewer", renderCell: (viewer) => <PersonText name={viewer.name} note={viewer.email} /> },
  { key: "method", header: "Signs in with", isHiddenOnPhone: true, renderCell: (viewer) => viewer.signsInWith },
  { key: "country", header: "Country", isHiddenOnPhone: true, renderCell: (viewer) => viewer.country },
  { key: "joined", header: "Joined", isHiddenOnPhone: true, renderCell: (viewer) => formatDate(viewer.joinedAt) },
  { key: "seen", header: "Last seen", isHiddenOnPhone: true, renderCell: (viewer) => formatTimeAgo(viewer.lastSeenAt) },
  {
    key: "hours",
    header: "Watch hours",
    isHiddenOnPhone: true,
    isNumeric: true,
    renderCell: (viewer) => viewer.watchHours,
  },
  {
    key: "status",
    header: "Status",
    isHiddenOnPhone: true,
    renderCell: (viewer) => (
      <StatusText text={viewer.isBlocked ? "Blocked" : "Active"} tone={viewer.isBlocked ? "bad" : "ok"} />
    ),
  },
  { key: "action", header: "", isNumeric: true, renderCell: (viewer) => <BlockButton viewer={viewer} /> },
];

function _searchableTexts(viewer: Viewer) {
  return [viewer.name, viewer.email];
}

export function ViewerTable({ viewers }: ViewerTableProps) {
  const { searchText, setSearchText, matchingRows } = useListSearch(viewers, _searchableTexts);
  const { page, pageCount, pageRows, goToPage } = usePaging(matchingRows, _ROWS_PER_PAGE);

  return (
    <>
      <SearchField
        label="Search viewers"
        placeholder="Name or email"
        value={searchText}
        onValueChange={setSearchText}
        className="mb-5 max-w-sm"
      />
      {matchingRows.length === 0 ? (
        <p className="py-14 text-lg text-soft">No viewers match that search.</p>
      ) : (
        <DataTable caption="Viewers" columns={_COLUMNS} rows={pageRows} readRowId={(viewer) => viewer.id} />
      )}
      <Pager page={page} pageCount={pageCount} onGoToPage={goToPage} />
    </>
  );
}
