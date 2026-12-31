import type { QueryClient } from "@tanstack/react-query";
import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { answerRequests, replyWith, replyWithData, requestsTo } from "@/test/fakeServer";
import { renderAsGuest, renderAsViewer } from "@/test/renderWithSession";
import { sampleFilm } from "@/test/sampleFilms";
import { FilmCard } from "../components/FilmCard";
import { closePlayer, startFilm } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";

const mockOpenStream = jest.fn();
const mockPreparePlayer = jest.fn();

jest.mock("../engine/openStream", () => ({
  openStream: (...parts: unknown[]) => {
    mockOpenStream(...parts);
    return Promise.resolve({ chooseLevel: jest.fn(), close: jest.fn() });
  },
}));

jest.mock("../engine/streamPlayer", () => ({
  preparePlayer: async (...parts: unknown[]) => mockPreparePlayer(...parts),
  forgetReadyPlayers: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn(), prefetch: jest.fn() }),
  usePathname: () => "/watch/another-film",
}));

const FILM = sampleFilm("Tea Hill");
const PREPARED_ADDRESS = "/playback/videos/tea-hill-video-1/prepared";
const START_ADDRESS = "/playback/videos/tea-hill-video-1/start";
const PREPARED = {
  playlistUrl: "http://localhost:4000/prepared.m3u8",
  resumeAtSeconds: 30,
  scenes: [],
  seekFrames: null,
};
const STARTED = { ...PREPARED, playlistUrl: "http://localhost:4000/started.m3u8", watchSessionId: "watching" };

function card() {
  return screen.getByRole("button", { name: /Tea Hill/ });
}

async function pointAtCard(queryClient: QueryClient) {
  await waitFor(() => expect(queryClient.isFetching()).toBe(0));
  fireEvent.pointerEnter(card());
  await waitFor(() => expect(requestsTo(PREPARED_ADDRESS)).toHaveLength(1));
}

beforeEach(() => {
  closePlayer();
  jest.clearAllMocks();
  answerRequests({
    "/me/places": replyWithData([]),
    [PREPARED_ADDRESS]: replyWithData(PREPARED),
    [START_ADDRESS]: replyWithData(STARTED),
  });
});

afterEach(() => act(closePlayer));

describe("starting a film at once", () => {
  it("prepares a film the viewer points at, without starting a watch session", async () => {
    const queryClient = renderAsViewer(<FilmCard film={FILM} />);
    await pointAtCard(queryClient);

    await waitFor(() => expect(mockPreparePlayer).toHaveBeenCalledWith(PREPARED.playlistUrl, 30));
    expect(requestsTo(START_ADDRESS)).toHaveLength(0);
  });

  it("plays what it prepared, and counts the view once", async () => {
    const queryClient = renderAsViewer(<FilmCard film={FILM} />);
    await pointAtCard(queryClient);
    fireEvent.click(card());

    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(1));
    expect(mockOpenStream.mock.lastCall.slice(1, 3)).toEqual([PREPARED.playlistUrl, 30]);
    await waitFor(() => expect(usePlayer.getState().watchSessionId).toBe("watching"));
    expect(requestsTo(START_ADDRESS)).toHaveLength(1);
  });

  it("prepares nothing when the pointer only passes over", async () => {
    const queryClient = renderAsViewer(<FilmCard film={FILM} />);
    await waitFor(() => expect(queryClient.isFetching()).toBe(0));
    fireEvent.pointerEnter(card());
    fireEvent.pointerLeave(card());
    await act(() => new Promise((resolve) => setTimeout(resolve, 150)));

    expect(requestsTo(PREPARED_ADDRESS)).toHaveLength(0);
  });

  it("does not prepare a film that a visitor may not watch", async () => {
    renderAsGuest(<FilmCard film={FILM} />);
    fireEvent.pointerEnter(card());
    await act(() => new Promise((resolve) => setTimeout(resolve, 150)));

    expect(requestsTo(PREPARED_ADDRESS)).toHaveLength(0);
  });

  it("still plays when preparing failed", async () => {
    answerRequests({
      "/me/places": replyWithData([]),
      [PREPARED_ADDRESS]: replyWith(500),
      [START_ADDRESS]: replyWithData(STARTED),
    });
    const queryClient = renderAsViewer(<FilmCard film={FILM} />);
    await pointAtCard(queryClient);
    fireEvent.click(card());

    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(1));
    expect(mockOpenStream.mock.lastCall[1]).toBe(STARTED.playlistUrl);
  });

  it("opens the film from the asked second, not from where it was prepared", async () => {
    const queryClient = renderAsViewer(<FilmCard film={FILM} />);
    await pointAtCard(queryClient);
    const [video] = FILM.videos;
    if (!video) throw new Error("The sample film has no video");
    await act(() => startFilm(FILM, video, 90));

    expect(mockOpenStream.mock.lastCall.slice(1, 3)).toEqual([STARTED.playlistUrl, 90]);
  });
});
