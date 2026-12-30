import { fireEvent, screen, waitFor } from "@testing-library/react";
import { requestsTo } from "@/test/fakeServer";
import { renderAsGuest, renderAsViewer } from "@/test/renderWithSession";
import { answerWithSampleFilms } from "@/test/sampleFilms";
import { WatchScreen } from "../components/WatchScreen";
import { closePlayer } from "../engine/playerControls";
import { usePlayer } from "../store/usePlayer";
import type { StreamEvents } from "../types/player";

const mockOpenStream = jest.fn();

jest.mock("../engine/openStream", () => ({
  openStream: (...parts: unknown[]) => {
    mockOpenStream(...parts);
    return Promise.resolve({ chooseLevel: jest.fn(), close: jest.fn() });
  },
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/watch/monsoon-express",
}));

class QuietObserver {
  observe() {}
  disconnect() {}
}

function streamEvents(): StreamEvents {
  return mockOpenStream.mock.lastCall[3];
}

beforeAll(() => {
  Object.defineProperty(window, "IntersectionObserver", { value: QuietObserver });
});

beforeEach(() => {
  closePlayer();
  mockOpenStream.mockReset();
  answerWithSampleFilms();
});

describe("WatchScreen", () => {
  it("opens the stream where the viewer stopped", async () => {
    renderAsViewer(<WatchScreen filmSlug="monsoon-express" />);

    expect(await screen.findByRole("heading", { name: "Monsoon Express" })).toBeInTheDocument();
    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(1));
    expect(mockOpenStream.mock.lastCall.slice(1, 3)).toEqual(["http://localhost:4000/media/link/main.m3u8", 3700]);
  });

  it("jumps to a scene", async () => {
    renderAsViewer(<WatchScreen filmSlug="monsoon-express" />);
    fireEvent.click(await screen.findByRole("button", { name: /^Something is off/ }));

    expect(usePlayer.getState().seconds).toBe(2064);
  });

  it("asks for a new link when the old one has expired", async () => {
    renderAsViewer(<WatchScreen filmSlug="monsoon-express" />);
    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(1));
    streamEvents().onLinkExpired();

    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(2));
    expect(requestsTo("/playback/videos/monsoon-express-video-1/start")).toHaveLength(2);
  });

  it("explains a stream that stopped, and tries again", async () => {
    renderAsViewer(<WatchScreen filmSlug="monsoon-express" />);
    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(1));
    streamEvents().onFailure();

    expect(await screen.findByRole("alert")).toHaveTextContent("The video stopped loading");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(mockOpenStream).toHaveBeenCalledTimes(2));
  });

  it("lets a viewer pick an episode of a series", async () => {
    renderAsViewer(<WatchScreen filmSlug="salt-road" />);
    fireEvent.click(await screen.findByRole("button", { name: /Episode 2/ }));

    expect(usePlayer.getState().video?.name).toBe("Episode 2");
  });

  it("turns the lights off and on", async () => {
    renderAsViewer(<WatchScreen filmSlug="monsoon-express" />);
    fireEvent.click(await screen.findByRole("button", { name: "Lights off" }));

    expect(screen.getByRole("button", { name: "Lights on" })).toHaveAttribute("aria-pressed", "true");
  });

  it("does not ask for a full film for a visitor", async () => {
    renderAsGuest(<WatchScreen filmSlug="monsoon-express" />);

    expect(await screen.findByRole("link", { name: "Sign up free" })).toBeInTheDocument();
    expect(mockOpenStream).not.toHaveBeenCalled();
  });

  it("explains an address that has no film", async () => {
    renderAsViewer(<WatchScreen filmSlug="no-such-film" />);

    expect(await screen.findByText(/could not find that film/)).toBeInTheDocument();
  });
});
