import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { renderAsViewer } from "@/test/renderWithSession";
import { answerWithSampleFilms, sampleFilm } from "@/test/sampleFilms";
import { JumpButton } from "../components/JumpButton";
import { HeldFrame } from "../components/HeldFrame";
import { SeekBar } from "../components/SeekBar";
import { closePlayer, startFilm } from "../engine/playerControls";
import { videoElement } from "../engine/videoElement";
import { useArrowSeek } from "../hooks/useArrowSeek";
import { spotAt } from "../lib/seekFrames";
import { shareAt } from "../lib/seekTrack";
import { usePlayer } from "../store/usePlayer";

jest.mock("../engine/openStream", () => ({
  openStream: () => Promise.resolve({ chooseLevel: jest.fn(), close: jest.fn() }),
}));

const FILM = sampleFilm("Monsoon Express");
const FRAMES = {
  sheetUrls: ["http://localhost:4000/one.jpg", "http://localhost:4000/two.jpg"],
  secondsBetween: 2,
  frameCount: 124,
  frameWidth: 240,
  frameHeight: 126,
  framesPerRow: 10,
  framesPerSheet: 100,
};
const TRACK = { left: 0, width: 216, top: 0, height: 24, right: 216, bottom: 24, x: 0, y: 0, toJSON: () => null };

let jumps: number[];
let showPicture: (mediaTime: number) => void;

function Player() {
  useArrowSeek();
  return (
    <>
      <HeldFrame />
      <SeekBar film={FILM} />
      <JumpButton seconds={10} />
    </>
  );
}

function point(kind: "pointerDown" | "pointerMove" | "pointerUp", clientX: number, pointerType = "mouse") {
  const event = new MouseEvent(kind.toLowerCase(), { bubbles: true, clientX, button: 0 });
  Object.defineProperties(event, { pointerType: { value: pointerType }, pointerId: { value: 1 } });
  fireEvent(screen.getByTestId("seek-track"), event);
}

async function openPlayer() {
  const [video] = FILM.videos;
  if (!video) throw new Error("The sample film has no video");
  renderAsViewer(<Player />);
  await act(() => startFilm(FILM, video, 0));
  act(() => usePlayer.setState({ seekFrames: FRAMES, durationSeconds: 200, seconds: 50 }));
  jumps = [];
}

beforeAll(() => {
  Element.prototype.setPointerCapture = jest.fn();
  Element.prototype.getBoundingClientRect = () => TRACK;
  const element = videoElement();
  jest.spyOn(element, "play").mockResolvedValue();
  jest.spyOn(element, "load").mockReturnValue();
  Object.defineProperty(element, "currentTime", { get: () => 0, set: (seconds: number) => jumps.push(seconds) });
  Object.defineProperty(element, "requestVideoFrameCallback", {
    value: (callback: (now: number, picture: { mediaTime: number }) => void) => {
      showPicture = (mediaTime) => callback(0, { mediaTime });
      return 1;
    },
  });
});

beforeEach(() => {
  jumps = [];
  answerWithSampleFilms();
});

afterEach(() => {
  act(closePlayer);
  jest.useRealTimers();
});

describe("finding a frame", () => {
  it("knows its sheet, column and row", () => {
    expect(spotAt(FRAMES, 0)).toEqual({ sheetUrl: FRAMES.sheetUrls[0], column: 0, row: 0 });
    expect(spotAt(FRAMES, 46)).toEqual({ sheetUrl: FRAMES.sheetUrls[0], column: 3, row: 2 });
    expect(spotAt(FRAMES, 224)).toEqual({ sheetUrl: FRAMES.sheetUrls[1], column: 2, row: 1 });
  });

  it("stays on the last frame at the very end", () => {
    expect(spotAt(FRAMES, 9999)).toEqual({ sheetUrl: FRAMES.sheetUrls[1], column: 3, row: 2 });
  });

  it("never points outside the bar", () => {
    expect([shareAt(-50, 0, 216), shareAt(108, 0, 216), shareAt(900, 0, 216)]).toEqual([0, 0.5, 1]);
  });
});

describe("the seek bar", () => {
  it("shows the frame and time under the mouse without moving the video", async () => {
    await openPlayer();
    point("pointerMove", 108);

    expect(screen.getByTestId("seek-peek")).toHaveTextContent("1:40");
    expect(screen.getByTestId("seek-frame").style.backgroundImage).toContain("one.jpg");
    expect(jumps).toEqual([]);
  });

  it("moves only the frame while dragging, and jumps once on release", async () => {
    await openPlayer();
    point("pointerDown", 58, "touch");
    point("pointerMove", 108, "touch");
    point("pointerMove", 158, "touch");
    expect(screen.getByTestId("seek-peek")).toHaveTextContent("2:30");
    expect(jumps).toEqual([]);

    point("pointerUp", 158, "touch");
    expect(jumps).toEqual([150]);
    expect(screen.queryByTestId("seek-peek")).not.toBeInTheDocument();
  });

  it("keeps the new frame over the video until the video shows that moment", async () => {
    await openPlayer();
    point("pointerDown", 108, "touch");
    point("pointerUp", 108, "touch");
    expect(screen.getByTestId("seek-frame")).toBeInTheDocument();

    act(() => showPicture(50));
    expect(screen.getByTestId("seek-frame")).toBeInTheDocument();
    act(() => showPicture(100.04));
    expect(screen.queryByTestId("seek-frame")).not.toBeInTheDocument();
  });

  it("adds up quick presses and arrow keys, then jumps once", async () => {
    await openPlayer();
    jest.useFakeTimers();
    fireEvent.click(screen.getByRole("button", { name: "Forward 10 seconds" }));
    fireEvent.click(screen.getByRole("button", { name: "Forward 10 seconds" }));
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    fireEvent.keyDown(screen.getByRole("slider", { name: "Seek" }), { key: "ArrowLeft" });
    fireEvent.keyDown(document.body, { key: "ArrowRight" });

    expect(screen.getByTestId("seek-peek")).toHaveTextContent("1:20");
    expect(jumps).toEqual([]);
    act(() => jest.advanceTimersByTime(1000));
    expect(jumps).toEqual([80]);
  });

  it("shows the artwork when a video has no frames", async () => {
    await openPlayer();
    act(() => usePlayer.setState({ seekFrames: null }));
    point("pointerMove", 108);

    await waitFor(() => expect(screen.getByTestId("seek-peek")).toHaveTextContent("1:40"));
    expect(screen.queryByTestId("seek-frame")).not.toBeInTheDocument();
  });
});
