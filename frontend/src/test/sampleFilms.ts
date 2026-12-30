import type { Film, FilmKind } from "@/features/catalog";
import { answerRequests, replyWithData } from "./fakeServer";

type SampleTitle = Readonly<{
  name: string;
  kind: FilmKind;
  category: string;
  language: string;
  runtimeSeconds: number;
}>;

function _filmFrom({ name, kind, category, language, runtimeSeconds }: SampleTitle): Film {
  const slug = name.toLowerCase().replaceAll(" ", "-");
  const mainKind = kind === "SERIES" ? ("EPISODE" as const) : ("FEATURE" as const);
  const video = { needsAccount: kind !== "SHORT", durationSeconds: runtimeSeconds, subtitleLanguages: ["English"] };
  const trailer = { id: `${slug}-trailer`, kind: "TRAILER" as const, name: "Official trailer", episodeNumber: null };
  const episodes = kind === "SERIES" ? [1, 2] : [null];
  return {
    slug,
    name,
    kind,
    language,
    id: `id-${slug}`,
    openingLine: `${name} begins.`,
    themeColor: "#1f5a63",
    posterUrl: null,
    backdropUrl: null,
    posterFocusPercent: 50,
    category,
    videos: [
      ...episodes.map((episodeNumber) => ({
        ...video,
        episodeNumber,
        id: `${slug}-video-${episodeNumber ?? 1}`,
        kind: mainKind,
        name: episodeNumber === null ? name : `Episode ${episodeNumber}`,
      })),
      { ...video, ...trailer, needsAccount: false, durationSeconds: 15 },
    ],
  };
}

const _SAMPLE_TITLES = [
  { name: "Monsoon Express", kind: "FILM", category: "Mystery", language: "Marathi", runtimeSeconds: 5160 },
  { name: "Tea Hill", kind: "FILM", category: "Drama", language: "Malayalam", runtimeSeconds: 6300 },
  { name: "Night Market", kind: "FILM", category: "Thriller", language: "Tamil", runtimeSeconds: 4020 },
  { name: "Salt Road", kind: "SERIES", category: "Adventure", language: "Hindi", runtimeSeconds: 2640 },
  { name: "Chai Break", kind: "SHORT", category: "Comedy", language: "Hindi", runtimeSeconds: 58 },
] as const;

export const SAMPLE_FILMS: readonly Film[] = _SAMPLE_TITLES.map(_filmFrom);

export function sampleFilm(name: string): Film {
  const film = SAMPLE_FILMS.find((candidate) => candidate.name === name);
  if (film === undefined) throw new Error(`There is no sample film called ${name}`);
  return film;
}

function _row(name: string, kind: string, filmNames: readonly string[]) {
  return { id: name, name, kind, titleIds: filmNames.map((filmName) => sampleFilm(filmName).id) };
}

export function answerWithSampleFilms(): void {
  const place = { titleId: "id-monsoon-express", videoId: "monsoon-express-video-1", durationSeconds: 5160 };
  const started = SAMPLE_FILMS.flatMap((film) => film.videos).map((video) => [
    `/playback/videos/${video.id}/start`,
    replyWithData({
      watchSessionId: `watching-${video.id}`,
      playlistUrl: "http://localhost:4000/media/link/main.m3u8",
      resumeAtSeconds: video.id === place.videoId ? 3700 : 0,
      scenes: [
        { name: "Opening", startsAtSeconds: 0 },
        { name: "Something is off", startsAtSeconds: 2064 },
      ],
      seekFrames: null,
    }),
  ]);
  answerRequests({
    "/catalog/titles": replyWithData(SAMPLE_FILMS),
    "/catalog/home": replyWithData([
      _row("Featured", "FEATURED", ["Tea Hill"]),
      _row("Trending now", "HAND_PICKED", ["Monsoon Express", "Tea Hill", "Night Market"]),
      _row("Watch right now", "HAND_PICKED", ["Chai Break"]),
    ]),
    "/me/my-list": replyWithData(["id-salt-road"]),
    "/me/places": replyWithData([{ ...place, positionSeconds: 3700, isFinished: false }]),
    ...Object.fromEntries(started),
  });
}
