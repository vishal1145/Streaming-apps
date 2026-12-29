import { minutesAgo, sampleReply } from "@/shared/lib/sampleReply";
import type { TodaySummary, WatchedTitle } from "../types/dashboard";

const _HOUR = 60;

function _watched(titleId: string, name: string, art: string, count: number): WatchedTitle {
  return { titleId, name, artworkUrl: `/sample-art/${art}.svg`, count };
}

let _watchingNow: WatchedTitle[] = [
  _watched("monsoon-express", "Monsoon Express", "train", 31),
  _watched("the-last-lighthouse", "The Last Lighthouse", "lighthouse", 19),
  _watched("salt-road", "Salt Road", "desert", 14),
  _watched("chai-break", "Chai Break", "tea", 9),
  _watched("tea-hill", "Tea Hill", "tea", 8),
  _watched("paper-kites", "Paper Kites", "kites", 6),
];

const _SAMPLE_SUMMARY: TodaySummary = {
  viewsPerHour: [
    210, 160, 120, 95, 80, 110, 190, 320, 410, 460, 520, 580, 640, 600, 560, 610, 700, 820, 960, 1040, 980, 860, 720,
    610,
  ],
  viewsChangePercent: 8,
  watchHours: 9640,
  plannedWatchHours: 10_000,
  usedTerabytes: 1.42,
  totalTerabytes: 2,
  failedJobCount: 1,
  reportedCommentCount: 3,
  draftCount: 2,
  topTitles: [
    _watched("monsoon-express", "Monsoon Express", "train", 48_210),
    _watched("the-last-lighthouse", "The Last Lighthouse", "lighthouse", 39_870),
    _watched("salt-road", "Salt Road", "desert", 31_440),
    _watched("paper-kites", "Paper Kites", "kites", 27_105),
    _watched("tea-hill", "Tea Hill", "tea", 22_390),
    _watched("chai-break", "Chai Break", "tea", 18_840),
  ],
  recentChanges: [
    { id: "1", adminName: "Chandan", action: "published", subject: "Monsoon Express", at: minutesAgo(4) },
    { id: "2", adminName: "Asha Rao", action: "uploaded", subject: "night-market-master.mov", at: minutesAgo(15) },
    { id: "3", adminName: "Asha Rao", action: "hid a comment on", subject: "Deep Blue School", at: minutesAgo(39) },
    { id: "4", adminName: "Vikram Nair", action: "reordered", subject: "New this week", at: minutesAgo(48) },
    { id: "5", adminName: "Chandan", action: "blocked", subject: "user_48213", at: minutesAgo(1.2 * _HOUR) },
  ],
};

function _nudge(title: WatchedTitle): WatchedTitle {
  const step = Math.floor(Math.random() * 3) - 1;
  return { ...title, count: Math.max(2, title.count + step) };
}

export function fetchTodaySummary(): Promise<TodaySummary> {
  return sampleReply(_SAMPLE_SUMMARY);
}

export function fetchWatchingNow(): Promise<WatchedTitle[]> {
  _watchingNow = _watchingNow.map(_nudge).sort((first, second) => second.count - first.count);
  return sampleReply(_watchingNow);
}
