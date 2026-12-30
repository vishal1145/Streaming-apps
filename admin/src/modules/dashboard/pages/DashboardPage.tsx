import { BarChart } from "@/shared/components/data/BarChart";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { Section } from "@/shared/components/layout/Section";
import { NeedsYou } from "../components/NeedsYou";
import { RecentChanges } from "../components/RecentChanges";
import { ThisMonth } from "../components/ThisMonth";
import { TodayHeadline } from "../components/TodayHeadline";
import { TopTitles } from "../components/TopTitles";
import { WatchingNow } from "../components/WatchingNow";
import { useRecentChanges, useTodaySummary, useWatchingNow } from "../queries/useDashboard";

const _HOUR_LABELS = ["24 hours ago", "18", "12", "6", "This hour"];

export function DashboardPage() {
  const summaryQuery = useTodaySummary();
  const recentChangesQuery = useRecentChanges();
  const watchingNowQuery = useWatchingNow();

  return (
    <PageColumns
      sideLabel="Watching now and latest changes"
      side={
        <>
          <QueryStateView query={watchingNowQuery}>{(titles) => <WatchingNow titles={titles} />}</QueryStateView>
          <QueryStateView query={recentChangesQuery}>{(changes) => <RecentChanges changes={changes} />}</QueryStateView>
        </>
      }
    >
      <QueryStateView query={summaryQuery}>
        {(summary) => (
          <>
            <TodayHeadline summary={summary} />
            <Section title="Last 24 hours" note="Views per hour">
              <BarChart
                label="Views per hour over the last 24 hours"
                values={summary.viewsPerHour}
                unit="views"
                axisLabels={_HOUR_LABELS}
              />
            </Section>
            <div className="grid gap-x-16 lg:grid-cols-2">
              <ThisMonth summary={summary} />
              <NeedsYou summary={summary} />
            </div>
            <TopTitles titles={summary.topTitles} />
          </>
        )}
      </QueryStateView>
    </PageColumns>
  );
}
