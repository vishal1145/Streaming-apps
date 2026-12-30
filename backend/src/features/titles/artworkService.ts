import { randomUUID } from "node:crypto";
import { rm, writeFile } from "node:fs/promises";
import { notFound } from "@/core/error-handling";
import { artworkFolder, resolveInside } from "@/core/storage";
import { recordChange } from "@/features/audit-log";
import { readImageType } from "./readImageType";
import { imageNotAccepted } from "./titleErrors";
import * as titleRepository from "./titleRepository";
import type { ArtworkKind } from "./types/title";

export async function replaceArtwork(
  titleId: string,
  kind: ArtworkKind,
  image: Buffer,
  actorId: string,
): Promise<void> {
  const imageType = readImageType(image);
  if (imageType === null) throw imageNotAccepted();
  const title = await titleRepository.findTitle(titleId);
  if (title === null) throw notFound("That title");

  const fileName = `${titleId}-${kind}-${randomUUID()}.${imageType}`;
  await writeFile(resolveInside(artworkFolder(), fileName), image);
  await titleRepository.changeArtwork(
    titleId,
    kind === "poster" ? { posterPath: fileName } : { backdropPath: fileName },
  );

  const olderFile = kind === "poster" ? title.posterPath : title.backdropPath;
  if (olderFile !== null) await rm(resolveInside(artworkFolder(), olderFile), { force: true });
  await recordChange({
    actorId,
    action: `changed the ${kind} of`,
    subjectKind: "title",
    subjectId: titleId,
    summary: title.name,
  });
}
