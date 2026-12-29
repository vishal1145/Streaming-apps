import { DataTable } from "@/shared/components/data/DataTable";
import { PersonText } from "@/shared/components/ui/PersonText";
import { StatusText } from "@/shared/components/ui/StatusText";
import { formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import type { TableColumn } from "@/shared/types";
import type { Admin } from "../types/admin";
import type { AdminTableProps } from "../types/props";
import { RemoveAdminButton } from "./RemoveAdminButton";
import { RoleSelect } from "./RoleSelect";

const _COLUMNS: TableColumn<Admin>[] = [
  { key: "name", header: "Name", renderCell: (admin) => <PersonText name={admin.name} note={admin.email} /> },
  { key: "role", header: "Role", isHiddenOnPhone: true, renderCell: (admin) => <RoleSelect admin={admin} /> },
  {
    key: "seen",
    header: "Last seen",
    isHiddenOnPhone: true,
    renderCell: (admin) => (admin.lastSeenAt === null ? "Never" : formatTimeAgo(admin.lastSeenAt)),
  },
  {
    key: "status",
    header: "Status",
    isHiddenOnPhone: true,
    renderCell: (admin) =>
      admin.lastSeenAt === null ? <StatusText text="Invited" tone="busy" /> : <StatusText text="Active" tone="ok" />,
  },
  { key: "action", header: "", isNumeric: true, renderCell: (admin) => <RemoveAdminButton admin={admin} /> },
];

export function AdminTable({ admins }: AdminTableProps) {
  return <DataTable caption="Admins" columns={_COLUMNS} rows={admins} readRowId={(admin) => admin.id} />;
}
