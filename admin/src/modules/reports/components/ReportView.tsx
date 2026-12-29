import { Link } from "react-router";
import { useTitles } from "@/entities/title";
import { BarChart } from "@/shared/components/data/BarChart";
import { RankedShares } from "@/shared/components/data/RankedShares";
import { DownloadIcon } from "@/shared/components/icons/commonIcons";
import { Section } from "@/shared/components/layout/Section";
import { Button } from "@/shared/components/ui/Button";
import { ThumbnailText } from "@/shared/components/ui/ThumbnailText";
import { titlePath } from "@/shared/constants/appRoutes";
import { countText } from "@/shared/lib/countText";
import { downloadReport } from "../lib/downloadReport";
import type { WatchingReportProps } from "../types/report";

const _MOST_LIKED_SHOWN = 4;

export function ReportView({ report, range }: WatchingReportProps) {
  const { data: titles = [] } = useTitles();
  const mostLiked = titles.toSorted((first, second) => second.likeCount - first.likeCount).slice(0, _MOST_LIKED_SHOWN);

  return (
    <>
      <dl className="grid grid-cols-2 gap-y-6 lg:grid-cols-4">
        {report.figures.map((figure) => (
          <div key={figure.name} className="border-line px-5 not-first:border-l max-lg:nth-3:border-l-0">
            <dt className="text-sm text-soft">{figure.name}</dt>
            <dd>
              <span className="my-1 block font-display text-4xl/tight sm:text-6xl/tight">{figure.value}</span>
              <span className="text-sm text-soft">
                <b className="text-ok">+{figure.changePercent}%</b> on the period before
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <Section
        title="Views per day"
        action={
          <Button type="button" tone="neutral" size="sm" onClick={() => downloadReport(report, range)}>
            <DownloadIcon className="size-4" />
            Export CSV
          </Button>
        }
      >
        <BarChart
          label={`Views per day over the last ${range} days`}
          values={report.viewsPerDay}
          unit="views"
          axisLabels={[`${range} days ago`, "Today"]}
        />
      </Section>
      <div className="grid gap-x-14 lg:grid-cols-3">
        <Section title="By country">
          <RankedShares shares={report.byCountry} />
        </Section>
        <Section title="By device">
          <RankedShares shares={report.byDevice} />
        </Section>
        <Section title="Most liked">
          {mostLiked.map((title) => (
            <Link
              key={title.id}
              to={titlePath(title.id)}
              className="block rounded-lg p-1.5 hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
            >
              <ThumbnailText
                imageUrl={title.artworkUrl}
                heading={title.name}
                note={countText(title.likeCount, "like")}
              />
            </Link>
          ))}
        </Section>
      </div>
    </>
  );
}
