import { fireEvent, screen, waitFor } from "@testing-library/react";
import { answerRequests, refuseWith, replyWith, replyWithData, requestMock, requestsTo } from "@/test/fakeServer";
import { renderAsGuest, TEST_VIEWER } from "@/test/renderWithSession";
import { RequireGuest } from "../components/RequireGuest";
import { SignInScreen } from "../components/SignInScreen";

const SEND_CODE_PATH = "/auth/email/request-code";
const VERIFY_CODE_PATH = "/auth/email/verify-code";
const WRONG_CODE_REPLY = refuseWith(401, "That code is not right.");
const replace = jest.fn();

jest.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));

function answerSignIn(replyByPath: Parameters<typeof answerRequests>[0] = {}) {
  answerRequests({
    "/auth/options": replyWithData({ googleSignIn: false, emailSignIn: true }),
    [SEND_CODE_PATH]: replyWith(204),
    [VERIFY_CODE_PATH]: replyWithData(TEST_VIEWER),
    ...replyByPath,
  });
}

function renderSignIn(problemCode?: string, nextPath?: string) {
  renderAsGuest(
    <RequireGuest leaveTo="/my-list">
      <SignInScreen problemCode={problemCode} nextPath={nextPath} />
    </RequireGuest>,
  );
}

function typeEmail(email: string) {
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: "Send my code" }));
}

async function typeCode(code: string) {
  fireEvent.change(await screen.findByLabelText("Six-digit code"), { target: { value: code } });
  fireEvent.click(screen.getByRole("button", { name: "Start watching" }));
}

beforeEach(() => {
  replace.mockReset();
  answerSignIn();
});

describe("signing in with a mailed code", () => {
  it("refuses an address that is not an email without asking the server", () => {
    renderSignIn();
    typeEmail("not-an-email");

    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(requestsTo(SEND_CODE_PATH)).toHaveLength(0);
  });

  it("mails a code to the tidied address and asks for it", async () => {
    renderSignIn();
    typeEmail("  viewer@example.com ");

    expect(await screen.findByLabelText("Six-digit code")).toBeInTheDocument();
    expect(screen.getByText(/We mailed it to viewer@example.com/u)).toBeInTheDocument();
    expect(requestsTo(SEND_CODE_PATH)[0]).toMatchObject({
      method: "post",
      withCredentials: true,
      data: JSON.stringify({ email: "viewer@example.com" }),
    });
  });

  it("says why when the code could not be mailed", async () => {
    answerSignIn({ [SEND_CODE_PATH]: refuseWith(429, "Too many tries. Wait a minute.") });
    renderSignIn();
    typeEmail("viewer@example.com");

    expect(await screen.findByText("Too many tries. Wait a minute.")).toBeInTheDocument();
    expect(screen.queryByLabelText("Six-digit code")).not.toBeInTheDocument();
  });

  it("refuses a code that is not six digits without asking the server", async () => {
    renderSignIn();
    typeEmail("viewer@example.com");
    await typeCode("12ab");

    expect(screen.getByText("Enter the six digits from the mail.")).toBeInTheDocument();
    expect(requestsTo(VERIFY_CODE_PATH)).toHaveLength(0);
  });

  it("keeps the viewer on the code step when the code is wrong", async () => {
    answerSignIn({ [VERIFY_CODE_PATH]: WRONG_CODE_REPLY });
    renderSignIn();
    typeEmail("viewer@example.com");
    await typeCode("000000");

    expect(await screen.findByText("That code is not right.")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("signs the viewer in and takes them where they were going", async () => {
    renderSignIn();
    typeEmail("viewer@example.com");
    await typeCode("123456");

    await waitFor(() => expect(replace).toHaveBeenCalledWith("/my-list"));
    expect(requestsTo(VERIFY_CODE_PATH)[0]).toMatchObject({
      data: JSON.stringify({ email: "viewer@example.com", code: "123456" }),
    });
    expect(requestsTo("/auth/session")).toHaveLength(0);
  });

  it("goes back to the email, kept as typed, and clears the old problem", async () => {
    answerSignIn({ [VERIFY_CODE_PATH]: WRONG_CODE_REPLY });
    renderSignIn();
    typeEmail("viewer@example.com");
    await typeCode("000000");
    await screen.findByText("That code is not right.");

    fireEvent.click(screen.getByRole("button", { name: "Use another email" }));

    expect(screen.getByLabelText("Email address")).toHaveValue("viewer@example.com");
    expect(screen.queryByText("That code is not right.")).not.toBeInTheDocument();
  });
});

describe("signing in with Google", () => {
  it("is offered only when the server says it is set up", async () => {
    answerSignIn({ "/auth/options": replyWithData({ googleSignIn: true, emailSignIn: true }) });
    renderSignIn();

    const link = await screen.findByRole("link", { name: "Continue with Google" });
    expect(link).toHaveAttribute("href", "http://localhost:4000/auth/google/start");
  });

  it("carries the page the viewer was going to", async () => {
    answerSignIn({ "/auth/options": replyWithData({ googleSignIn: true, emailSignIn: true }) });
    renderSignIn(undefined, "/watch/the-last-lighthouse");

    const link = await screen.findByRole("link", { name: "Continue with Google" });
    expect(link).toHaveAttribute("href", "http://localhost:4000/auth/google/start?next=%2Fwatch%2Fthe-last-lighthouse");
  });

  it("is hidden when the server says it is not set up", async () => {
    renderSignIn();

    await waitFor(() => expect(requestMock).toHaveBeenCalled());
    expect(screen.queryByRole("link", { name: "Continue with Google" })).not.toBeInTheDocument();
  });

  it("explains why Google sent the viewer back", () => {
    renderSignIn("AUTH_GOOGLE_EMAIL_NOT_VERIFIED");

    expect(screen.getByRole("alert")).toHaveTextContent("Google has not verified that email address yet.");
  });
});
