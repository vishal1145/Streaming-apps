import { minutesAgo, sampleReply } from "@/shared/lib/sampleReply";
import type { Viewer } from "../types/viewer";

const _HOUR = 60;
const _DAY = 1440;

function _viewer(
  id: string,
  [name, email, signsInWith, country]: readonly [string, string, Viewer["signsInWith"], string],
  [joinedDaysAgo, seenMinutesAgo, watchHours]: readonly [number, number, number],
  isBlocked = false,
): Viewer {
  return {
    id,
    name,
    email,
    signsInWith,
    country,
    joinedAt: minutesAgo(joinedDaysAgo * _DAY),
    lastSeenAt: minutesAgo(seenMinutesAgo),
    watchHours,
    isBlocked,
  };
}

let _viewers: Viewer[] = [
  _viewer("1", ["Rhea Menon", "rhea.m@example.com", "Google", "India"], [17, 2, 41.2]),
  _viewer("2", ["Dev Kapoor", "devk@example.com", "Email code", "India"], [27, _HOUR, 28.6]),
  _viewer("3", ["Lena Fischer", "lena.f@example.com", "Google", "Germany"], [31, 5 * _HOUR, 19.4]),
  _viewer("4", ["Omar Haddad", "omar.h@example.com", "Email code", "UAE"], [38, _DAY, 17.9]),
  _viewer("5", ["user_48213", "promo48213@example.com", "Email code", "Unknown"], [3, 21, 0.1], true),
  _viewer("6", ["Meera Shah", "meera.s@example.com", "Google", "India"], [45, 3 * _HOUR, 33.8]),
  _viewer("7", ["Jack Turner", "jack.t@example.com", "Google", "United States"], [50, 2 * _DAY, 8.3]),
  _viewer("8", ["Arjun Pillai", "arjun.p@example.com", "Email code", "India"], [60, 5 * _HOUR, 22.1]),
  _viewer("9", ["Sofia Rossi", "sofia.r@example.com", "Google", "Italy"], [72, 7 * _DAY, 5.7]),
  _viewer("10", ["anon_774", "a774@example.com", "Email code", "Unknown"], [4, 2 * _HOUR, 0.4]),
];

export function fetchViewers(): Promise<Viewer[]> {
  return sampleReply(_viewers);
}

export function switchBlocked(viewer: Viewer): Promise<void> {
  _viewers = _viewers.map((known) => (known.id === viewer.id ? { ...known, isBlocked: !viewer.isBlocked } : known));
  return sampleReply(undefined);
}
