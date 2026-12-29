import { fireEvent, screen, waitFor } from "@testing-library/react";
import { renderAsGuest, renderAsViewer } from "@/test/renderWithSession";
import { WatchScreen } from "../components/WatchScreen";
import { usePlayer } from "../store/usePlayer";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/watch/monsoon-express",
}));

class QuietObserver {
  observe() {}
  disconnect() {}
}

beforeAll(() => {
  Object.defineProperty(window, "IntersectionObserver", { value: QuietObserver });
});

beforeEach(() => usePlayer.getState().stop());

describe("WatchScreen", () => {
  it("starts a film where the viewer stopped", async () => {
    renderAsViewer(<WatchScreen filmId="monsoon-express" />);

    expect(await screen.findByRole("heading", { name: "Monsoon Express" })).toBeInTheDocument();
    await waitFor(() => expect(usePlayer.getState()).toMatchObject({ isPlaying: true, seconds: 3700 }));
  });

  it("jumps to a scene", async () => {
    renderAsViewer(<WatchScreen filmId="monsoon-express" />);
    fireEvent.click(await screen.findByRole("button", { name: /^Something is off/ }));

    expect(usePlayer.getState().seconds).toBe(2064);
  });

  it("turns the lights off and on", async () => {
    renderAsViewer(<WatchScreen filmId="monsoon-express" />);
    fireEvent.click(await screen.findByRole("button", { name: "Lights off" }));

    expect(screen.getByRole("button", { name: "Lights on" })).toHaveAttribute("aria-pressed", "true");
  });

  it("does not play a full film for a visitor", async () => {
    renderAsGuest(<WatchScreen filmId="monsoon-express" />);

    expect(await screen.findByRole("link", { name: "Sign up free" })).toBeInTheDocument();
    expect(usePlayer.getState().film).toBeNull();
  });

  it("explains an address that has no film", async () => {
    renderAsViewer(<WatchScreen filmId="no-such-film" />);

    expect(await screen.findByText(/could not find that film/)).toBeInTheDocument();
  });
});
