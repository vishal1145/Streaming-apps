import { DataTable } from "@/shared/components/data/DataTable";
import { PersonText } from "@/shared/components/ui/PersonText";
import { StatusText } from "@/shared/components/ui/StatusText";
import { formatDate, formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import type { TableColumn } from "@/shared/types";
import type { ViewerTableProps } from "../types/props";
import type { Viewer } from "../types/viewer";
import { BlockButton } from "./BlockButton";

const _COLUMNS: TableColumn<Viewer>[] = [
  { key: "name", header: "Viewer", renderCell: (viewer) => <PersonText name={viewer.name} note={viewer.email} /> },
  { key: "method", header: "Signs in with", isHiddenOnPhone: true, renderCell: (viewer) => viewer.signsInWith },
  { key: "joined", header: "Joined", isHiddenOnPhone: true, renderCell: (viewer) => formatDate(viewer.joinedAt) },
  {
    key: "seen",
    header: "Last seen",
    isHiddenOnPhone: true,
    renderCell: (viewer) => (viewer.lastSeenAt === null ? "Not yet" : formatTimeAgo(viewer.lastSeenAt)),
  },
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

export function ViewerTable({ viewers }: ViewerTableProps) {
  if (viewers.length === 0) return <p className="py-14 text-lg text-soft">No viewers match that search.</p>;
  return <DataTable caption="Viewers" columns={_COLUMNS} rows={viewers} readRowId={(viewer) => viewer.id} />;
}
