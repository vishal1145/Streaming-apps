import { Link } from "react-router";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { formatTimeAgo } from "@/shared/lib/formatTimeAgo";
import type { RecentChangesProps } from "../types/props";

export function RecentChanges({ changes }: RecentChangesProps) {
  return (
    <section aria-label="Latest changes" className="mt-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xl font-extrabold tracking-tight">Latest changes</h2>
        <Link to={APP_ROUTES.auditLog} className="text-sm font-bold text-soft hover:text-strong hover:underline">
          All
        </Link>
      </div>
      {changes.map((change) => (
        <p key={change.id} className="border-line px-1.5 py-2 text-sm not-first:border-t">
          <b>{change.adminName}</b> <span className="text-soft">{change.action}</span> {change.subject}
          <span className="block font-mono text-xs text-soft">{formatTimeAgo(change.at)}</span>
        </p>
      ))}
    </section>
  );
}
