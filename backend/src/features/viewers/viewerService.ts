import { recordChange } from "@/features/audit-log";
import { buildPage, pageWindow } from "@/shared/lib";
import type { PageRequest } from "@/shared/types";
import * as viewerRepository from "./viewerRepository";

const _SECONDS_PER_HOUR = 3600;

function _hours(seconds: number): number {
  return Number((seconds / _SECONDS_PER_HOUR).toFixed(1));
}

export async function listViewers(search: string, request: PageRequest) {
  const [users, totalItems] = await viewerRepository.findViewers(search, pageWindow(request));
  const watched = await viewerRepository.sumWatchedSeconds(users.map((user) => user.id));
  const viewers = users.map((user) => ({
    id: user.id,
    name: user.displayName,
    email: user.email,
    signsInWith: user._count.oauthAccounts > 0 ? ("Google" as const) : ("Email code" as const),
    joinedAt: user.createdAt,
    lastSeenAt: user.lastSeenAt,
    watchHours: _hours(watched.get(user.id) ?? 0),
    isBlocked: user.isBlocked,
  }));
  return buildPage(viewers, totalItems, request);
}

export async function setBlocked(viewerId: string, isBlocked: boolean, actorId: string): Promise<void> {
  const summary = await viewerRepository.setBlocked(viewerId, isBlocked);
  const action = isBlocked ? "blocked" : "unblocked";
  await recordChange({ actorId, action, subjectKind: "viewer", subjectId: viewerId, summary });
}
