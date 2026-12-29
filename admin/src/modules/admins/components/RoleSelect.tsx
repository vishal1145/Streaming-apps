import type { AdminRole } from "@/core/rbac";
import { ROLE_OPTIONS } from "../lib/roleOptions";
import { useAdminActions } from "../queries/useAdmins";
import type { AdminProps } from "../types/props";

export function RoleSelect({ admin }: AdminProps) {
  const { changeRole } = useAdminActions();

  return (
    <select
      aria-label={`Role of ${admin.name}`}
      value={admin.role}
      disabled={changeRole.isPending}
      onChange={(event) => changeRole.mutate({ adminId: admin.id, role: event.target.value as AdminRole })}
      className="h-9 rounded-full bg-tile px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent"
    >
      {ROLE_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
