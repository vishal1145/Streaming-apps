import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useSessionStore } from "@/core/auth";
import { SignInPanel } from "../components/SignInPanel";

const VIEWER = { id: "viewer-1", email: "viewer@example.com", displayName: "viewer", avatarUrl: null, role: "VIEWER" };

function replyWith(status: number, body?: unknown) {
  const text = body === undefined ? "" : JSON.stringify(body);
  return Promise.resolve({ ok: status < 400, status, text: () => Promise.resolve(text) });
}

function renderPanel(onSignedIn = jest.fn(), problemCode?: string) {
  const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <SignInPanel onSignedIn={onSignedIn} problemCode={problemCode} />
    </QueryClientProvider>,
  );
  return onSignedIn;
}

async function askForCode() {
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "viewer@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: "Send my code" }));
  return screen.findByLabelText("Six-digit code");
}

describe("SignInPanel", () => {
  const fetchMock = jest.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockImplementation(() => replyWith(200, { googleSignIn: false }));
    global.fetch = fetchMock;
    useSessionStore.getState().clear();
  });

  function answerSignIn(...replies: ReturnType<typeof replyWith>[]) {
    fetchMock.mockImplementation((url: string) =>
      url.endsWith("/auth/options") ? replyWith(200, { googleSignIn: false }) : (replies.shift() ?? replyWith(500)),
    );
  }

  it("offers Google only when the server says it is set up", async () => {
    fetchMock.mockImplementation(() => replyWith(200, { googleSignIn: true }));
    renderPanel();

    const link = await screen.findByRole("link", { name: "Continue with Google" });
    expect(link).toHaveAttribute("href", "http://localhost:4000/auth/google/start");
  });

  it("explains why a Google sign-in was sent back", () => {
    renderPanel(jest.fn(), "AUTH_GOOGLE_EMAIL_NOT_VERIFIED");

    expect(screen.getByRole("alert")).toHaveTextContent("Google has not verified that email address yet.");
  });

  it("does not call the server for something that is not an email", () => {
    renderPanel();
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "viewer" } });
    fireEvent.click(screen.getByRole("button", { name: "Send my code" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email address.");
    expect(fetchMock.mock.calls.every(([url]) => String(url).endsWith("/auth/options"))).toBe(true);
  });

  it("signs the viewer in with the mailed code", async () => {
    answerSignIn(replyWith(204), replyWith(200, { user: VIEWER }));
    const onSignedIn = renderPanel();

    fireEvent.change(await askForCode(), { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "Start watching" }));

    await waitFor(() => expect(onSignedIn).toHaveBeenCalledTimes(1));
    expect(useSessionStore.getState().status).toBe("signedIn");
    expect(JSON.parse(fetchMock.mock.calls.at(-1)[1].body)).toEqual({ email: "viewer@example.com", code: "123456" });
  });

  it("shows why the server refused a code and stays signed out", async () => {
    answerSignIn(
      replyWith(204),
      replyWith(401, { kind: "authentication", message: "That code is not valid or has expired." }),
    );
    const onSignedIn = renderPanel();

    fireEvent.change(await askForCode(), { target: { value: "000000" } });
    fireEvent.click(screen.getByRole("button", { name: "Start watching" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("That code is not valid or has expired.");
    expect(onSignedIn).not.toHaveBeenCalled();
    expect(useSessionStore.getState().status).toBe("guest");
  });

  it("lets the viewer go back and use another email", async () => {
    answerSignIn(replyWith(204));
    renderPanel();
    await askForCode();

    fireEvent.click(screen.getByRole("button", { name: "Use another email" }));

    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  });
});
