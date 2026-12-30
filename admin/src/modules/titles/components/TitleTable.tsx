import { Link } from "react-router";
import { categoryText, KIND_LABEL, lengthText, TitleStatusText, useTitleActions } from "@/entities/title";
import type { Title } from "@/entities/title";
import { DataTable } from "@/shared/components/data/DataTable";
import { Pager } from "@/shared/components/data/Pager";
import { Button } from "@/shared/components/ui/Button";
import { ThumbnailText } from "@/shared/components/ui/ThumbnailText";
import { titlePath } from "@/shared/constants/appRoutes";
import { usePaging } from "@/shared/hooks/usePaging";
import { useRowSelection } from "@/shared/hooks/useRowSelection";
import { countText, formatWhole } from "@/shared/lib/countText";
import { formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import { notify } from "@/shared/lib/notify";
import type { TableColumn } from "@/shared/types";
import type { TitleListProps } from "../types/props";

const _ROWS_PER_PAGE = 8;

const _COLUMNS: TableColumn<Title>[] = [
  {
    key: "name",
    header: "Title",
    renderCell: (title) => (
      <Link to={titlePath(title.id)} className="block rounded-md focus-visible:outline-2 focus-visible:outline-accent">
        <ThumbnailText
          imageUrl={title.backdropUrl}
          heading={title.name}
          note={`${categoryText(title)} · ${title.language} · ${lengthText(title)}`}
        />
      </Link>
    ),
  },
  { key: "kind", header: "Kind", isHiddenOnPhone: true, renderCell: (title) => KIND_LABEL[title.kind] },
  { key: "status", header: "Status", renderCell: (title) => <TitleStatusText status={title.status} /> },
  { key: "videos", header: "Videos", isHiddenOnPhone: true, isNumeric: true, renderCell: (title) => title.videoCount },
  {
    key: "views",
    header: "Views",
    isHiddenOnPhone: true,
    isNumeric: true,
    renderCell: (title) => (title.viewCount > 0 ? formatWhole(title.viewCount) : "None yet"),
  },
  { key: "updated", header: "Updated", isHiddenOnPhone: true, renderCell: (title) => formatTimeAgo(title.updatedAt) },
];

export function TitleTable({ titles }: TitleListProps) {
  const { page, pageCount, pageRows, goToPage } = usePaging(titles, _ROWS_PER_PAGE);
  const selection = useRowSelection<string>();
  const { update } = useTitleActions();

  async function changeSelected(status: "PUBLISHED" | "ARCHIVED", doneWord: string) {
    const changing = titles.filter(
      (title) => selection.selectedIds.has(title.id) && (status !== "PUBLISHED" || title.videoCount > 0),
    );
    await Promise.all(changing.map((title) => update.mutateAsync({ titleId: title.id, change: { status } })));
    selection.clearSelection();
    notify.success(`${countText(changing.length, "title")} ${doneWord}`);
  }

  return (
    <>
      {selection.selectedCount > 0 ? (
        <div className="mb-2 flex items-center gap-2.5 rounded-xl bg-tile px-3 py-2 font-bold">
          <span className="mr-auto">{selection.selectedCount} selected</span>
          <Button type="button" tone="solid" size="sm" onClick={() => void changeSelected("PUBLISHED", "published")}>
            Publish
          </Button>
          <Button type="button" tone="outline" size="sm" onClick={() => void changeSelected("ARCHIVED", "archived")}>
            Archive
          </Button>
          <Button type="button" tone="ghost" size="sm" onClick={selection.clearSelection}>
            Clear
          </Button>
        </div>
      ) : null}
      <DataTable
        caption="Titles"
        columns={_COLUMNS}
        rows={pageRows}
        readRowId={(title) => title.id}
        selection={selection}
      />
      <Pager page={page} pageCount={pageCount} onGoToPage={goToPage} />
    </>
  );
}
