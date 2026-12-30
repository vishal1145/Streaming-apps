import { database } from "@/core/database";
import type { BucketCount, NamedCount, Period, PeriodTotals, WatchedTitle } from "./types/report";

const _MOST_COUNTRIES = 5;

export async function countViewsPerBucket({ from, to }: Period, bucketSeconds: number): Promise<BucketCount[]> {
  return database.$queryRaw<BucketCount[]>`
    SELECT floor(extract(epoch FROM started_at - ${from}::timestamptz) / ${bucketSeconds}::int)::int AS bucket,
           count(*)::int AS views
    FROM watch_sessions
    WHERE started_at >= ${from} AND started_at < ${to}
    GROUP BY bucket`;
}

export async function readTotals({ from, to }: Period): Promise<PeriodTotals> {
  const [totals] = await database.$queryRaw<PeriodTotals[]>`
    SELECT count(*)::int AS views,
           coalesce(sum(watched_seconds), 0)::int AS "watchedSeconds",
           (count(DISTINCT user_id) + count(*) FILTER (WHERE user_id IS NULL))::int AS people
    FROM watch_sessions
    WHERE started_at >= ${from} AND started_at < ${to}`;
  return totals ?? { views: 0, watchedSeconds: 0, people: 0 };
}

export async function findTopTitles(since: Date, howMany: number): Promise<WatchedTitle[]> {
  return database.$queryRaw<WatchedTitle[]>`
    SELECT titles.id AS "titleId", titles.name, titles.backdrop_path AS "backdropPath", count(*)::int AS count
    FROM watch_sessions
    JOIN videos ON videos.id = watch_sessions.video_id
    JOIN titles ON titles.id = videos.title_id
    WHERE watch_sessions.started_at >= ${since}
    GROUP BY titles.id
    ORDER BY count DESC
    LIMIT ${howMany}`;
}

export async function findBeingWatched(since: Date, howMany: number): Promise<WatchedTitle[]> {
  return database.$queryRaw<WatchedTitle[]>`
    SELECT titles.id AS "titleId", titles.name, titles.backdrop_path AS "backdropPath", count(*)::int AS count
    FROM watch_sessions
    JOIN videos ON videos.id = watch_sessions.video_id
    JOIN titles ON titles.id = videos.title_id
    WHERE watch_sessions.last_beat_at >= ${since}
    GROUP BY titles.id
    ORDER BY count DESC
    LIMIT ${howMany}`;
}

export async function countByCountry({ from, to }: Period): Promise<NamedCount[]> {
  const rows = await database.watchSession.groupBy({
    by: ["country"],
    where: { startedAt: { gte: from, lt: to } },
    _count: { _all: true },
    orderBy: { _count: { country: "desc" } },
    take: _MOST_COUNTRIES,
  });
  return rows.map((row) => ({ name: row.country, count: row._count._all }));
}

export async function countByDevice({ from, to }: Period): Promise<NamedCount[]> {
  const rows = await database.watchSession.groupBy({
    by: ["device"],
    where: { startedAt: { gte: from, lt: to } },
    _count: { _all: true },
  });
  return rows.map((row) => ({ name: row.device, count: row._count._all }));
}

export async function countWaitingWork() {
  const [failedJobCount, reportedCommentCount, draftCount] = await Promise.all([
    database.transcodeJob.count({ where: { status: "FAILED" } }),
    database.comment.count({ where: { status: "VISIBLE", reports: { some: { status: "OPEN" } } } }),
    database.title.count({ where: { status: "DRAFT" } }),
  ]);
  return { failedJobCount, reportedCommentCount, draftCount };
}
