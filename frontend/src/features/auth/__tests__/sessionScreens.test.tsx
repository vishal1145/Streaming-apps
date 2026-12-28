import { fireEvent, screen } from "@testing-library/react";
import { answerRequests, leaveRequestsUnanswered, replyWith, requestsTo } from "@/test/fakeServer";
import { renderAsGuest, renderAsViewer, renderWhileChecking } from "@/test/renderWithSession";
import { Toaster } from "@/shared/components/feedback/Toaster";
import { RequireAccount } from "../components/RequireAccount";
import { RequireGuest } from "../components/RequireGuest";
import { SessionMenu } from "../components/SessionMenu";

const SIGN_OUT_PATH = "/auth/sign-out";
const replace = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/my-list",
}));

function openAccountMenu() {
  const account = screen.getByRole("button", { name: "Account of Chandan Kumar" });
  fireEvent.click(account);
  return account;
}

beforeEach(() => {
  replace.mockReset();
  answerRequests({ [SIGN_OUT_PATH]: replyWith(204) });
});

describe("SessionMenu", () => {
  it("offers a visitor sign up and log in", () => {
    renderAsGuest(<SessionMenu />);

    expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/sign-in");
    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute("href", "/sign-in");
  });

  it("shows neither choice while the session is still being checked", () => {
    leaveRequestsUnanswered();
    renderWhileChecking(<SessionMenu />);

    expect(screen.queryByRole("link", { name: "Log in" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("shows who is signed in and signs them out through the API", async () => {
    renderAsViewer(
      <>
        <SessionMenu />
        <Toaster />
      </>,
    );

    openAccountMenu();
    expect(screen.getByText("viewer@example.com")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    expect(await screen.findByRole("link", { name: "Log in" })).toBeInTheDocument();
    expect(screen.getByText("You are signed out.")).toBeInTheDocument();
    expect(requestsTo(SIGN_OUT_PATH)[0]).toMatchObject({ method: "POST", credentials: "include" });
  });

  it("keeps the viewer signed in and says so when the server could not sign them out", async () => {
    answerRequests({ [SIGN_OUT_PATH]: replyWith(503) });
    renderAsViewer(
      <>
        <SessionMenu />
        <Toaster />
      </>,
    );

    openAccountMenu();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    expect(await screen.findByText("The server ran into a problem. Please try again shortly.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Account of Chandan Kumar" })).toBeInTheDocument();
  });

  it("closes the account menu with Escape", () => {
    renderAsViewer(<SessionMenu />);
    const account = openAccountMenu();

    fireEvent.keyDown(account, { key: "Escape" });

    expect(account).toHaveAttribute("aria-expanded", "false");
  });
});

describe("RequireAccount", () => {
  it("sends a visitor to sign in and remembers where they were going", () => {
    renderAsGuest(<RequireAccount>Private list</RequireAccount>);

    expect(screen.queryByText("Private list")).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith("/sign-in?next=%2Fmy-list");
  });

  it("waits while the session is still being checked", () => {
    leaveRequestsUnanswered();
    renderWhileChecking(<RequireAccount>Private list</RequireAccount>);

    expect(replace).not.toHaveBeenCalled();
    expect(screen.queryByText("Private list")).not.toBeInTheDocument();
  });

  it("shows the page to a signed-in viewer", () => {
    renderAsViewer(<RequireAccount>Private list</RequireAccount>);

    expect(screen.getByText("Private list")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });
});

describe("RequireGuest", () => {
  it("takes a viewer who is already signed in straight to where they were going", () => {
    renderAsViewer(<RequireGuest leaveTo="/my-list">Sign-in form</RequireGuest>);

    expect(screen.queryByText("Sign-in form")).not.toBeInTheDocument();
    expect(replace).toHaveBeenCalledWith("/my-list");
  });

  it("waits while the session is still being checked", () => {
    leaveRequestsUnanswered();
    renderWhileChecking(<RequireGuest leaveTo="/">Sign-in form</RequireGuest>);

    expect(replace).not.toHaveBeenCalled();
    expect(screen.queryByText("Sign-in form")).not.toBeInTheDocument();
  });

  it("shows the page to a visitor", () => {
    renderAsGuest(<RequireGuest leaveTo="/">Sign-in form</RequireGuest>);

    expect(screen.getByText("Sign-in form")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });
});
