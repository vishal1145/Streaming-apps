import { database } from "@/core/database";

const _PLACES_KEPT = 200;

export async function findListedTitleIds(userId: string): Promise<string[]> {
  const items = await database.myListItem.findMany({
    where: { userId },
    orderBy: { addedAt: "desc" },
    select: { titleId: true },
  });
  return items.map((item) => item.titleId);
}

export async function addToList(userId: string, titleId: string): Promise<void> {
  const item = { userId, titleId };
  await database.myListItem.upsert({ where: { userId_titleId: item }, create: item, update: {} });
}

export async function removeFromList(userId: string, titleId: string): Promise<void> {
  await database.myListItem.deleteMany({ where: { userId, titleId } });
}

export async function findLikedTitleIds(userId: string): Promise<string[]> {
  const likes = await database.titleLike.findMany({ where: { userId }, select: { titleId: true } });
  return likes.map((like) => like.titleId);
}

export async function addLike(userId: string, titleId: string): Promise<void> {
  const like = { userId, titleId };
  await database.titleLike.upsert({ where: { userId_titleId: like }, create: like, update: {} });
}

export async function removeLike(userId: string, titleId: string): Promise<void> {
  await database.titleLike.deleteMany({ where: { userId, titleId } });
}

export async function findPlaces(userId: string) {
  return database.watchProgress.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    take: _PLACES_KEPT,
    select: {
      videoId: true,
      positionSeconds: true,
      isFinished: true,
      video: { select: { titleId: true, durationSeconds: true } },
    },
  });
}

export async function forgetPlace(userId: string, videoId: string): Promise<void> {
  await database.watchProgress.deleteMany({ where: { userId, videoId } });
}
