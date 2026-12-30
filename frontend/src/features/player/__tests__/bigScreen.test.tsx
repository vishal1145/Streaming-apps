import { act, fireEvent, screen } from "@testing-library/react";
import { renderAsViewer } from "@/test/renderWithSession";
import { answerWithSampleFilms, sampleFilm } from "@/test/sampleFilms";
import { BigScreen } from "../components/BigScreen";
import { openBigScreen } from "../engine/bigScreen";
import { closePlayer, startFilm } from "../engine/playerControls";
import { raiseSubtitles } from "../engine/subtitlePlace";
import { videoElement } from "../engine/videoElement";
import { useArrowSeek } from "../hooks/useArrowSeek";
import { usePlayerKeys } from "../hooks/usePlayerKeys";
import { usePlayer } from "../store/usePlayer";

jest.mock("../engine/openStream", () => ({
  openStream: () => Promise.resolve({ chooseLevel: jest.fn(), close: jest.fn() }),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/watch/monsoon-express",
}));

const FILM = sampleFilm("Monsoon Express");
const QUALITIES = [
  { level: 1, label: "1080p" },
  { level: 0, label: "720p" },
];

let fullScreenElement: Element | null;
let pause: jest.SpyInstance;

function Player() {
  useArrowSeek();
  usePlayerKeys();
  return (
    <main>
      <input aria-label="Search" />
      <BigScreen />
    </main>
  );
}

function bigScreen() {
  return screen.getByRole("region", { name: "Big screen" });
}

function setFullScreen(element: Element | null) {
  fullScreenElement = element;
  document.dispatchEvent(new Event("fullscreenchange"));
}

function pointer(kind: "pointermove" | "pointerdown" | "pointerover" | "pointerout", target: Element, details = {}) {
  const { pointerType = "mouse", clientX = 0 } = details as { pointerType?: string; clientX?: number };
  const event = new MouseEvent(kind, { bubbles: true, clientX });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  fireEvent(target, event);
}

function wait(milliseconds: number) {
  act(() => jest.advanceTimersByTime(milliseconds));
}

function press(key: string, target: Element = document.body) {
  return fireEvent.keyDown(target, { key });
}

async function openPlayer() {
  const [video] = FILM.videos;
  if (!video) throw new Error("The sample film has no video");
  renderAsViewer(<Player />);
  await act(() => startFilm(FILM, video, 0));
  act(() => usePlayer.setState({ isWaiting: false, durationSeconds: 200, seconds: 50, volume: 50 }));
}

async function openFullScreen() {
  await openPlayer();
  jest.useFakeTimers();
  await act(async () => openBigScreen());
}

beforeEach(() => {
  answerWithSampleFilms();
  fullScreenElement = null;
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => fullScreenElement });
  document.documentElement.requestFullscreen = jest.fn(async () => setFullScreen(document.documentElement));
  document.exitFullscreen = jest.fn(async () => setFullScreen(null));
  pause = jest.spyOn(videoElement(), "pause").mockReturnValue();
});

afterEach(() => {
  act(closePlayer);
  jest.useRealTimers();
  pause.mockRestore();
});

describe("entering and leaving", () => {
  it("fills the display with the same video, and gives it back without a pause", async () => {
    await openFullScreen();
    expect(document.documentElement.requestFullscreen).toHaveBeenCalledTimes(1);
    expect(bigScreen()).toContainElement(videoElement());

    fireEvent.click(screen.getByRole("button", { name: "Exit full screen" }));
    expect(document.exitFullscreen).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("region", { name: "Big screen" })).not.toBeInTheDocument();
    expect(videoElement().isConnected).toBe(true);
    expect(pause).not.toHaveBeenCalled();
  });

  it("follows the browser when it leaves full screen by itself", async () => {
    await openFullScreen();
    act(() => setFullScreen(null));

    expect(usePlayer.getState().isBigScreen).toBe(false);
  });

  it("fills the window when the browser has no full screen, and leaves with Escape", async () => {
    Object.defineProperty(document.documentElement, "requestFullscreen", { configurable: true, value: undefined });
    await openFullScreen();
    expect(bigScreen()).toBeInTheDocument();

    press("Escape");
    expect(usePlayer.getState().isBigScreen).toBe(false);
  });

  it("leaves on a double click and keeps playing", async () => {
    await openFullScreen();
    const picture = screen.getByRole("button", { name: "Play or pause" });
    fireEvent.click(picture, { detail: 1 });
    fireEvent.click(picture, { detail: 2 });
    wait(1000);

    expect(usePlayer.getState().isBigScreen).toBe(false);
    expect(pause).not.toHaveBeenCalled();
  });

  it("keeps the page behind out of reach until the viewer is back", async () => {
    await openFullScreen();
    expect(screen.getByLabelText("Search")).toHaveAttribute("inert");

    press("f");
    expect(screen.getByLabelText("Search")).not.toHaveAttribute("inert");
  });
});

describe("hiding the controls", () => {
  it("hides them after three quiet seconds and shows them when the mouse moves", async () => {
    await openFullScreen();
    wait(2900);
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");
    wait(200);
    expect(bigScreen()).toHaveAttribute("data-controls", "hidden");
    expect(bigScreen()).toHaveClass("cursor-none");

    pointer("pointermove", bigScreen(), { clientX: 40 });
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");
    wait(3100);
    expect(bigScreen()).toHaveAttribute("data-controls", "hidden");
  });

  it.each([
    ["paused", { isPlaying: false }, { isPlaying: true }],
    ["loading", { isWaiting: true }, { isWaiting: false }],
    ["dragging the seek bar", { aimSeconds: 20 }, { aimSeconds: null }],
  ])("keeps them while %s", async (_reason, during, after) => {
    await openFullScreen();
    act(() => usePlayer.setState(during));
    wait(10_000);
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");

    act(() => usePlayer.setState(after));
    wait(2900);
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");
    wait(200);
    expect(bigScreen()).toHaveAttribute("data-controls", "hidden");
  });

  it("keeps them while the mouse is on them", async () => {
    await openFullScreen();
    const controls = screen.getByLabelText("Full screen player");
    pointer("pointerover", controls);
    wait(10_000);
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");

    pointer("pointerout", controls);
    wait(3100);
    expect(bigScreen()).toHaveAttribute("data-controls", "hidden");
  });

  it("keeps them while the quality menu is open", async () => {
    await openFullScreen();
    act(() => usePlayer.setState({ qualities: QUALITIES }));
    fireEvent.click(screen.getByRole("button", { name: "Quality" }), { detail: 1 });
    wait(10_000);
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");

    fireEvent.click(screen.getByRole("menuitemradio", { name: "720p" }), { detail: 1 });
    expect(usePlayer.getState().chosenLevel).toBe(0);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    wait(3100);
    expect(bigScreen()).toHaveAttribute("data-controls", "hidden");
  });

  it("closes the quality menu with a click on the video, and does nothing else", async () => {
    await openFullScreen();
    act(() => usePlayer.setState({ qualities: QUALITIES }));
    fireEvent.click(screen.getByRole("button", { name: "Quality" }), { detail: 1 });
    const picture = screen.getByRole("button", { name: "Play or pause" });
    pointer("pointerdown", picture);
    act(() => picture.focus());
    fireEvent.click(picture, { detail: 1 });
    wait(1000);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(pause).not.toHaveBeenCalled();
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");
  });

  it("shows and hides them with a tap, without pausing", async () => {
    await openFullScreen();
    const picture = screen.getByRole("button", { name: "Play or pause" });
    pointer("pointerdown", picture, { pointerType: "touch" });
    fireEvent.click(picture, { detail: 1 });
    expect(bigScreen()).toHaveAttribute("data-controls", "hidden");
    fireEvent.click(picture, { detail: 1 });
    expect(bigScreen()).toHaveAttribute("data-controls", "shown");
    expect(pause).not.toHaveBeenCalled();
  });
});

describe("the keyboard", () => {
  it("plays, mutes, changes the volume and leaves", async () => {
    await openFullScreen();
    press(" ");
    press("k");
    expect(pause).toHaveBeenCalledTimes(2);

    press("ArrowUp");
    expect(usePlayer.getState().volume).toBe(55);
    press("ArrowDown");
    press("m");
    expect(usePlayer.getState().volume).toBe(0);
    press("m");
    expect(usePlayer.getState().volume).toBe(50);

    press("f");
    expect(usePlayer.getState().isBigScreen).toBe(false);
  });

  it("jumps ten seconds once for each arrow press", async () => {
    await openFullScreen();
    press("ArrowRight");
    expect(usePlayer.getState().aimSeconds).toBe(60);
    press("ArrowLeft", screen.getByRole("slider", { name: "Seek" }));
    expect(usePlayer.getState().aimSeconds).toBe(50);
  });

  it("leaves a focused button and slider to do their own work", async () => {
    await openFullScreen();
    expect(press(" ", screen.getByRole("button", { name: "Subtitles" }))).toBe(true);
    expect(press("ArrowUp", screen.getByRole("slider", { name: "Volume" }))).toBe(true);
    expect(pause).not.toHaveBeenCalled();
    expect(usePlayer.getState().volume).toBe(50);

    press("m", screen.getByRole("slider", { name: "Volume" }));
    expect(usePlayer.getState().volume).toBe(0);
  });

  it("does nothing while the viewer types or is only browsing", async () => {
    await openPlayer();
    press("f");
    expect(usePlayer.getState().isBigScreen).toBe(false);

    act(() => usePlayer.setState({ isStageVisible: true }));
    press("f", screen.getByLabelText("Search"));
    press("ArrowUp");
    expect(usePlayer.getState()).toMatchObject({ isBigScreen: false, volume: 50 });
    press("f");
    expect(usePlayer.getState().isBigScreen).toBe(true);
    act(() => usePlayer.setState({ isStageVisible: false }));
  });
});

describe("subtitles", () => {
  it("move above the controls, and back", () => {
    const cue = { text: "One\nTwo", line: "auto", snapToLines: true };
    const placedByTheFilm = { text: "Top", line: 5, snapToLines: true };
    const track = Object.assign(new EventTarget(), { cues: [cue, placedByTheFilm], activeCues: [] });
    Object.defineProperty(videoElement(), "textTracks", { configurable: true, value: [track] });

    const lower = raiseSubtitles({
      screenHeight: 1000,
      pictureSize: { width: 1600, height: 1000 },
      coveredHeight: 100,
    });
    expect(cue).toMatchObject({ line: 78, snapToLines: false });
    expect(placedByTheFilm.line).toBe(5);

    lower();
    expect(cue).toMatchObject({ line: "auto", snapToLines: true });
  });
});
