import { env } from "@/core/config";
import { artworkAddress, readDiskSpace } from "@/core/storage";
import { daysInSeconds, secondsFromNow } from "@/shared/lib";
import * as reportRepository from "./reportRepository";
import type { BucketCount, NamedCount, Period, WatchedTitle } from "./types/report";

const _SECONDS_PER_HOUR = 3600;
const _SECONDS_PER_MINUTE = 60;
const _HOURS_PER_DAY = 24;
const _DAYS_PER_WEEK = 7;
const _FULL_PERCENT = 100;
const _TITLES_SHOWN = 6;
const _STILL_WATCHING_SECONDS = 45;
const _DEVICE_NAME: Readonly<Record<string, string>> = {
  PHONE: "Phone",
  TABLET: "Tablet",
  COMPUTER: "Computer",
  TV: "TV",
};
const _COUNTRY_NAMES = new Intl.DisplayNames("en", { type: "region" });

function _lastDays(days: number, endingDaysAgo = 0): Period {
  return {
    from: secondsFromNow(-daysInSeconds(days + endingDaysAgo)),
    to: secondsFromNow(-daysInSeconds(endingDaysAgo)),
  };
}

function _fillBuckets(counts: readonly BucketCount[], howMany: number): number[] {
  const viewsByBucket = new Map(counts.map(({ bucket, views }) => [bucket, views]));
  return Array.from({ length: howMany }, (_, bucket) => viewsByBucket.get(bucket) ?? 0);
}

function _changePercent(now: number, before: number): number | null {
  if (before === 0) return null;
  return Number((((now - before) / before) * _FULL_PERCENT).toFixed(1));
}

function _figure(now: number, before: number) {
  return { value: Number(now.toFixed(1)), changePercent: _changePercent(now, before) };
}

function _asShares(counts: readonly NamedCount[], totalViews: number, nameOf: (name: string | null) => string) {
  const shares = counts
    .map(({ name, count }) => ({ name: nameOf(name), percent: Math.round((count / totalViews) * _FULL_PERCENT) }))
    .filter((share) => share.percent > 0);
  return shares.toSorted((first, second) => second.percent - first.percent);
}

function _countryName(code: string | null): string {
  return code === null ? "Not known" : (_COUNTRY_NAMES.of(code) ?? code);
}

function _withArtwork({ backdropPath, ...title }: WatchedTitle) {
  return { ...title, backdropUrl: artworkAddress(backdropPath) };
}

function _startOfMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export async function readToday() {
  const lastDay = _lastDays(1);
  const [perHour, today, yesterday, month, disk, waiting, topTitles] = await Promise.all([
    reportRepository.countViewsPerBucket(lastDay, _SECONDS_PER_HOUR),
    reportRepository.readTotals(lastDay),
    reportRepository.readTotals(_lastDays(1, 1)),
    reportRepository.readTotals({ from: _startOfMonth(), to: new Date() }),
    readDiskSpace(),
    reportRepository.countWaitingWork(),
    reportRepository.findTopTitles(_lastDays(_DAYS_PER_WEEK).from, _TITLES_SHOWN),
  ]);
  return {
    ...waiting,
    viewsPerHour: _fillBuckets(perHour, _HOURS_PER_DAY),
    viewsChangePercent: _changePercent(today.views, yesterday.views),
    watchHours: Math.round(month.watchedSeconds / _SECONDS_PER_HOUR),
    plannedWatchHours: env.PLANNED_WATCH_HOURS,
    usedBytes: disk.totalBytes - disk.freeBytes,
    totalBytes: disk.totalBytes,
    topTitles: topTitles.map(_withArtwork),
  };
}

export async function readWatchingNow() {
  const titles = await reportRepository.findBeingWatched(secondsFromNow(-_STILL_WATCHING_SECONDS), _TITLES_SHOWN);
  return titles.map(_withArtwork);
}

export async function readReport(days: number) {
  const period = _lastDays(days);
  const [perDay, now, before, countries, devices] = await Promise.all([
    reportRepository.countViewsPerBucket(period, daysInSeconds(1)),
    reportRepository.readTotals(period),
    reportRepository.readTotals(_lastDays(days, days)),
    reportRepository.countByCountry(period),
    reportRepository.countByDevice(period),
  ]);
  const averageMinutes = ({ views, watchedSeconds }: typeof now) =>
    views === 0 ? 0 : watchedSeconds / views / _SECONDS_PER_MINUTE;

  return {
    views: _figure(now.views, before.views),
    watchHours: _figure(now.watchedSeconds / _SECONDS_PER_HOUR, before.watchedSeconds / _SECONDS_PER_HOUR),
    people: _figure(now.people, before.people),
    averageMinutes: _figure(averageMinutes(now), averageMinutes(before)),
    viewsPerDay: _fillBuckets(perDay, days),
    byCountry: _asShares(countries, now.views, _countryName),
    byDevice: _asShares(devices, now.views, (device) => _DEVICE_NAME[device ?? ""] ?? "Not known"),
  };
}
