import { sampleFilm, SAMPLE_FILMS } from "@/test/sampleFilms";
import { mainVideosOf } from "@/features/catalog";
import { canWatch, filmBeside, filmsAfter, sceneAt, videoAfter, videoToPlay } from "../lib/playback";

const FIRST_FILM = sampleFilm("Monsoon Express");
const LAST_FILM = sampleFilm("Chai Break");
const SERIES = sampleFilm("Salt Road");

function placeIn(videoId: string, isFinished: boolean) {
  return { titleId: SERIES.id, videoId, positionSeconds: 10, durationSeconds: 100, isFinished };
}

describe("playback", () => {
  it("lets a visitor watch shorts and trailers but not full films", () => {
    const [film, trailer] = FIRST_FILM.videos;
    const [short] = LAST_FILM.videos;
    if (!film || !trailer || !short) throw new Error("The sample films have no videos");

    expect([film, trailer, short].map((video) => canWatch(video, "guest"))).toEqual([false, true, true]);
    expect(canWatch(film, "signedIn")).toBe(true);
  });

  it("picks the episode a viewer is on, and the next one when it is finished", () => {
    expect(videoToPlay(SERIES, undefined)?.name).toBe("Episode 1");
    expect(videoToPlay(SERIES, placeIn("salt-road-video-1", false))?.name).toBe("Episode 1");
    expect(videoToPlay(SERIES, placeIn("salt-road-video-1", true))?.name).toBe("Episode 2");
  });

  it("knows the last episode has nothing after it", () => {
    const [first, second] = mainVideosOf(SERIES);
    if (!first || !second) throw new Error("The sample series has no episodes");

    expect(videoAfter(SERIES, first)).toBe(second);
    expect(videoAfter(SERIES, second)).toBeUndefined();
  });

  it("knows which scene is on", () => {
    const scenes = [
      { name: "Opening", startsAtSeconds: 0 },
      { name: "The ending", startsAtSeconds: 50 },
    ];

    expect(sceneAt(scenes, 49.9)?.name).toBe("Opening");
    expect(sceneAt(scenes, 50)?.name).toBe("The ending");
    expect(sceneAt([], 5)).toBeUndefined();
  });

  it("goes round from the last film to the first", () => {
    expect(filmBeside(SAMPLE_FILMS, LAST_FILM, 1)).toBe(FIRST_FILM);
    expect(filmBeside(SAMPLE_FILMS, FIRST_FILM, -1)).toBe(LAST_FILM);
    expect(filmsAfter(SAMPLE_FILMS, LAST_FILM, 2)).toEqual(SAMPLE_FILMS.slice(0, 2));
  });
});
