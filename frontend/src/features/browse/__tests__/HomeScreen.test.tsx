import { fireEvent, screen, within } from "@testing-library/react";
import { closePlayer, TitleGate, usePlayer } from "@/features/player";
import { answerWithSampleFilms } from "@/test/sampleFilms";
import { renderAsGuest, renderAsViewer } from "@/test/renderWithSession";
import { HomeScreen } from "../components/HomeScreen";

const push = jest.fn();

jest.mock("@/features/player/engine/openStream", () => ({
  openStream: () => Promise.resolve({ chooseLevel: jest.fn(), close: jest.fn() }),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

function renderVisitorHome() {
  renderAsGuest(
    <>
      <HomeScreen />
      <TitleGate />
    </>,
  );
}

async function openFromShelf(shelfName: string, filmName: string) {
  const shelf = await screen.findByRole("region", { name: shelfName });
  fireEvent.click(within(shelf).getByRole("button", { name: filmName }));
}

beforeEach(() => {
  push.mockReset();
  closePlayer();
  answerWithSampleFilms();
});

describe("HomeScreen", () => {
  it("plays a short for a visitor straight away", async () => {
    renderVisitorHome();
    await openFromShelf("Watch right now", "Chai Break, Short");

    expect(usePlayer.getState()).toMatchObject({ isPlaying: true, film: { name: "Chai Break" } });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("asks a visitor to sign up for a full film, and brings them back to it", async () => {
    renderVisitorHome();
    await openFromShelf("Trending now", "Tea Hill, Film");

    const gate = screen.getByRole("dialog", { name: "Tea Hill" });
    expect(within(gate).getByRole("link", { name: "Sign up free" })).toHaveAttribute(
      "href",
      "/sign-in?next=%2Fwatch%2Ftea-hill",
    );
    expect(usePlayer.getState().film).toBeNull();
  });

  it("still lets a visitor watch the trailer", async () => {
    renderVisitorHome();
    await openFromShelf("Trending now", "Tea Hill, Film");
    fireEvent.click(screen.getByRole("button", { name: "Watch the trailer" }));

    expect(usePlayer.getState()).toMatchObject({
      isPlaying: true,
      video: { kind: "TRAILER" },
      film: { name: "Tea Hill" },
    });
  });

  it("shows one language at a time", async () => {
    renderVisitorHome();
    fireEvent.click(await screen.findByRole("button", { name: /^Tamil/ }));

    expect(screen.getByRole("heading", { name: "In Tamil" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Tea Hill, Film" })).not.toBeInTheDocument();
  });

  it("opens the film for a signed-in viewer", async () => {
    renderAsViewer(<HomeScreen />);
    const [firstMatch] = await screen.findAllByRole("button", { name: /^Tea Hill\b/ });
    if (firstMatch === undefined) throw new Error("Expected a Tea Hill card");
    fireEvent.click(firstMatch);

    expect(push).toHaveBeenCalledWith("/watch/tea-hill");
  });

  it("shows a signed-in viewer where they stopped", async () => {
    renderAsViewer(<HomeScreen />);
    const shelf = await screen.findByRole("region", { name: "Continue watching" });

    expect(within(shelf).getByText("Monsoon Express")).toBeInTheDocument();
    expect(within(shelf).getByText("24 min left")).toBeInTheDocument();
  });
});
