import { randomUUID } from "node:crypto";
import { copyFile, mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { env } from "@/core/config";
import { database } from "@/core/database";
import { prepareFolders, uploadFolder } from "@/core/storage";
import * as categoryService from "@/features/categories/categoryService";
import * as homeRowService from "@/features/home-rows/homeRowService";
import { replaceArtwork } from "@/features/titles/artworkService";
import * as titleRepository from "@/features/titles/titleRepository";
import * as titleService from "@/features/titles/titleService";
import { replaceScenes, saveSubtitle } from "@/features/titles/videoService";
import { runProgram } from "@/features/transcoding/runProgram";
import * as uploadService from "@/features/uploads/uploadService";

const FOLDER = join(import.meta.dirname, "sample-films");
const LINE_EVERY_SECONDS = 8;
const LINE_STAYS_SECONDS = 5;
const TRAILER_SECONDS = 15;
const SECONDS_BY_KIND = { FILM: 60, SERIES: 40, SHORT: 30 };
const EPISODES = 2;

type SampleFilm = {
  name: string;
  kind: "FILM" | "SERIES" | "SHORT";
  category: string;
  language: string;
  themeColor: string;
  posterFocusPercent: number;
  artwork: string;
  synopsis: string;
  lines: string[];
};

function clock(seconds: number): string {
  return `00:${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}.000`;
}

function subtitleText(lines: string[], seconds: number): string {
  const count = Math.floor(seconds / LINE_EVERY_SECONDS);
  const cues = Array.from({ length: count }, (_, position) => {
    const startsAt = position * LINE_EVERY_SECONDS + 1;
    return `${clock(startsAt)} --> ${clock(startsAt + LINE_STAYS_SECONDS)}\n${lines[position % lines.length]}`;
  });
  return `WEBVTT\n\n${cues.join("\n\n")}\n`;
}

async function drawVideo(film: SampleFilm, seconds: number, filePath: string): Promise<void> {
  const slowPan = `scale=1440:-2,crop=1280:720:x='(iw-ow)*t/${seconds}':y='(ih-oh)/2',format=yuv420p`;
  await runProgram({
    program: env.FFMPEG_PATH,
    programArguments: [
      ...["-y", "-loglevel", "error", "-loop", "1", "-framerate", "25", "-t", String(seconds)],
      ...["-i", join(FOLDER, "artwork", `${film.artwork}.webp`)],
      ...["-f", "lavfi", "-t", String(seconds), "-i", "sine=frequency=196:sample_rate=48000,volume=0.05"],
      ...["-vf", slowPan, "-c:v", "libx264", "-preset", "ultrafast", "-c:a", "aac", "-shortest", filePath],
    ],
  });
}

const scratch = await mkdtemp(join(tmpdir(), "kissa-films-"));
const films = JSON.parse(await readFile(join(FOLDER, "films.json"), "utf8")) as SampleFilm[];
await prepareFolders();

const owner = await database.user.upsert({
  where: { email: env.SUPER_ADMIN_EMAIL ?? "owner@example.com" },
  create: { email: env.SUPER_ADMIN_EMAIL ?? "owner@example.com", displayName: "Kissa", role: "SUPER_ADMIN" },
  update: {},
});

async function upload(
  film: SampleFilm,
  titleId: string,
  videoKind: "FEATURE" | "EPISODE" | "TRAILER",
  seconds: number,
) {
  const filePath = join(scratch, `${randomUUID()}.mp4`);
  await drawVideo(film, seconds, filePath);
  const { size } = await stat(filePath);
  const { uploadId, videoId } = await uploadService.startUpload(
    { titleId, videoKind, fileName: `${film.artwork}.mp4`, sizeBytes: size },
    owner.id,
  );
  await copyFile(filePath, join(uploadFolder(), uploadId));
  await uploadService.finishUpload(uploadId);
  return videoId;
}

async function addFilm(film: SampleFilm): Promise<string> {
  const { kind, name, lines, artwork, ...details } = film;
  const title = await titleService.createTitle({ name, kind }, owner.id);
  await titleService.changeTitle(title.id, { ...details, openingLine: details.synopsis }, owner.id);
  await replaceArtwork(title.id, "backdrop", await readFile(join(FOLDER, "artwork", `${artwork}.webp`)), owner.id);

  const seconds = SECONDS_BY_KIND[kind];
  const mainKind = kind === "SERIES" ? "EPISODE" : "FEATURE";
  for (let count = 0; count < (kind === "SERIES" ? EPISODES : 1); count += 1) {
    const videoId = await upload(film, title.id, mainKind, seconds);
    const text = subtitleText(lines, seconds);
    await saveSubtitle({ videoId, language: "en", label: "English", text }, owner.id);
    const scenes = ["Opening", "The arrival", "Something is off", "No way back", "The ending"];
    await replaceScenes(
      videoId,
      scenes.map((scene, position) => ({
        name: scene,
        startsAtSeconds: Math.round((seconds * position) / scenes.length),
      })),
      owner.id,
    );
  }
  if (kind !== "SHORT") await upload(film, title.id, "TRAILER", TRAILER_SECONDS);
  await titleRepository.changeTitle(title.id, { status: "LIVE", publishedAt: new Date() });
  console.log(`Added ${name}`);
  return title.id;
}

if ((await database.title.count()) > 0) {
  console.log("There are titles already, so no sample films were added.");
} else {
  const categories = [...new Set(films.map((film) => film.category))];
  await categoryService.saveCategories(
    categories.map((name) => ({ id: randomUUID(), name })),
    owner.id,
  );
  const idByName = new Map<string, string>();
  for (const film of films) idByName.set(film.name, await addFilm(film));

  const idsOf = (names: string[]) => names.flatMap((name) => idByName.get(name) ?? []);
  const namesOf = (matches: (film: SampleFilm) => boolean) => films.filter(matches).map((film) => film.name);
  const row = { id: "", kind: "HAND_PICKED" as const, isVisible: true };
  await homeRowService.saveRows(
    [
      { ...row, id: randomUUID(), kind: "FEATURED", name: "Featured", titleIds: idsOf(["The Last Lighthouse"]) },
      { ...row, id: randomUUID(), name: "Trending now", titleIds: idsOf(namesOf((film) => film.kind !== "SHORT")) },
      { ...row, id: randomUUID(), name: "Watch right now", titleIds: idsOf(namesOf((film) => film.kind === "SHORT")) },
      { ...row, id: randomUUID(), kind: "NEWEST", name: "New this week", titleIds: [] },
      {
        ...row,
        id: randomUUID(),
        name: "Keep the lights on",
        titleIds: idsOf(namesOf((film) => ["Mystery", "Thriller"].includes(film.category) && film.kind !== "SHORT")),
      },
    ],
    owner.id,
  );
  console.log("Done. Keep the worker running: it is converting the videos now.");
}

await rm(scratch, { recursive: true, force: true });
await database.$disconnect();
process.exit(0);
