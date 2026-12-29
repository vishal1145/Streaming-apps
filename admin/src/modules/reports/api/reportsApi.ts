import { formatWhole } from "@/shared/lib/countText";
import { sampleReply } from "@/shared/lib/sampleReply";
import type { ReportRange, WatchingReport } from "../types/report";

const _QUIET_DAY_VIEWS = 8200;
const _WAVE_VIEWS = 2100;
const _GROWTH_VIEWS = 3200;
const _DAYS_PER_WEEK = 7;
const _HOURS_PER_DAY = 321.4;
const _PEOPLE_PER_DAY = 1327;

function _viewsOnDay(day: number, dayCount: number): number {
  const wave = Math.sin((day / _DAYS_PER_WEEK) * Math.PI * 2) * _WAVE_VIEWS;
  const growth = (day / dayCount) * _GROWTH_VIEWS;
  return Math.round(_QUIET_DAY_VIEWS + _WAVE_VIEWS + wave + growth);
}

export function fetchReport(range: ReportRange): Promise<WatchingReport> {
  const dayCount = Number(range);
  const viewsPerDay = Array.from({ length: dayCount }, (_, day) => _viewsOnDay(day, dayCount));
  const totalViews = viewsPerDay.reduce((total, views) => total + views, 0);

  return sampleReply({
    figures: [
      { name: "Views", value: formatWhole(totalViews), changePercent: 12.4 },
      { name: "Watch hours", value: formatWhole(Math.round(dayCount * _HOURS_PER_DAY)), changePercent: 9.1 },
      { name: "People watching", value: formatWhole(dayCount * _PEOPLE_PER_DAY), changePercent: 6.8 },
      { name: "Average watch", value: "18 min", changePercent: 1.2 },
    ],
    viewsPerDay,
    byCountry: [
      { name: "India", percent: 64 },
      { name: "United States", percent: 11 },
      { name: "UAE", percent: 7 },
      { name: "United Kingdom", percent: 6 },
      { name: "Canada", percent: 4 },
      { name: "Elsewhere", percent: 8 },
    ],
    byDevice: [
      { name: "Phone", percent: 61 },
      { name: "Computer", percent: 27 },
      { name: "TV", percent: 9 },
      { name: "Tablet", percent: 3 },
    ],
  });
}
