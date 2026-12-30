import { database } from "@/core/database";
import type { PageWindow } from "@/shared/types";

export async function findViewers(search: string, window: PageWindow) {
  const contains = { contains: search, mode: "insensitive" } as const;
  const where = { role: "VIEWER", OR: [{ email: contains }, { displayName: contains }] } as const;
  return Promise.all([
    database.user.findMany({
      ...window,
      where: { ...where, OR: [...where.OR] },
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { oauthAccounts: true } } },
    }),
    database.user.count({ where: { ...where, OR: [...where.OR] } }),
  ]);
}

export async function sumWatchedSeconds(userIds: string[]): Promise<ReadonlyMap<string | null, number>> {
  const totals = await database.watchSession.groupBy({
    by: ["userId"],
    where: { userId: { in: userIds } },
    _sum: { watchedSeconds: true },
  });
  return new Map(totals.map((total) => [total.userId, total._sum.watchedSeconds ?? 0]));
}

export async function setBlocked(viewerId: string, isBlocked: boolean): Promise<string> {
  const { displayName } = await database.user.update({
    where: { id: viewerId, role: "VIEWER" },
    data: { isBlocked, ...(isBlocked && { sessions: { deleteMany: {} } }) },
  });
  return displayName;
}
