import { SAMPLE_FILMS } from "@/features/catalog/api/sampleFilms";
import { canWatch, captionAt, filmBeside, filmsAfter, sceneAt } from "../lib/playback";

const [firstFilm, secondFilm] = SAMPLE_FILMS;
const lastFilm = SAMPLE_FILMS.at(-1);
const short = SAMPLE_FILMS.find((film) => film.kind === "SHORT");

if (!firstFilm || !secondFilm || !lastFilm || !short) throw new Error("The sample catalog is missing films");

describe("playback", () => {
  it("lets a visitor watch shorts but not full films", () => {
    expect(canWatch(short, "guest")).toBe(true);
    expect(canWatch(firstFilm, "guest")).toBe(false);
    expect(canWatch(firstFilm, "signedIn")).toBe(true);
  });

  it("knows which scene is on", () => {
    expect(sceneAt(firstFilm, 0)?.name).toBe("Opening");
    expect(sceneAt(firstFilm, firstFilm.runtimeSeconds - 1)?.name).toBe("The ending");
  });

  it("shows a line for five seconds, then clears it", () => {
    expect(captionAt(firstFilm, 8)).toBe(firstFilm.lines[1]);
    expect(captionAt(firstFilm, 13)).toBeUndefined();
  });

  it("goes round from the last film to the first", () => {
    expect(filmBeside(SAMPLE_FILMS, lastFilm, 1)).toBe(firstFilm);
    expect(filmBeside(SAMPLE_FILMS, firstFilm, -1)).toBe(lastFilm);
    expect(filmsAfter(SAMPLE_FILMS, lastFilm, 2)).toEqual([firstFilm, secondFilm]);
  });
});
