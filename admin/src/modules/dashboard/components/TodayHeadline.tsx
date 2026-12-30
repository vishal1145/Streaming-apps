import { Link } from "react-router";
import { titlePath } from "@/shared/constants/appRoutes";
import { countText } from "@/shared/lib/countText";
import { useWatchingNow } from "../queries/useDashboard";
import type { SummaryProps } from "../types/props";

const _TODAY = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

function _changeText(changePercent: number | null): string {
  if (changePercent === null) return "";
  return `, ${Math.abs(changePercent)}% ${changePercent < 0 ? "down" : "up"} on the day before`;
}

export function TodayHeadline({ summary }: SummaryProps) {
  const { data: watchingNow = [] } = useWatchingNow();
  const watchingCount = watchingNow.reduce((total, title) => total + title.count, 0);
  const viewsToday = summary.viewsPerHour.reduce((total, views) => total + views, 0);
  const favourite = watchingNow[0];

  return (
    <header>
      <p className="mb-2.5 text-sm font-semibold text-soft">{_TODAY.format(new Date())}</p>
      <h1 className="font-display text-5xl/none text-balance uppercase sm:text-8xl/none">
        {watchingCount} watching
        <br />
        right now
      </h1>
      <p className="mt-3 max-w-[58ch] text-lg text-pretty text-soft">
        {countText(viewsToday, "view")} in the last 24 hours{_changeText(summary.viewsChangePercent)}.
        {favourite ? (
          <>
            {" Most people are on "}
            <Link to={titlePath(favourite.titleId)} className="font-bold text-strong underline underline-offset-3">
              {favourite.name}
            </Link>
            .
          </>
        ) : null}
      </p>
    </header>
  );
}
