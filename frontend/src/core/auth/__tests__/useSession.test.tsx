import { useQuery } from "@tanstack/react-query";
import { act, screen } from "@testing-library/react";
import { forgetViewer, useSession } from "@/core/auth";
import { httpClient } from "@/core/http/httpClient";
import {
  answerRequests,
  leaveRequestsUnanswered,
  refuseWith,
  replyWith,
  replyWithData,
  requestMock,
} from "@/test/fakeServer";
import { renderAsViewer, renderWhileChecking, TEST_VIEWER } from "@/test/renderWithSession";

function SessionProbe() {
  const { status, viewer } = useSession();
  return <p>{viewer ? `${status}: ${viewer.displayName}` : status}</p>;
}

function letPendingWorkFinish() {
  return act(() => new Promise((resolve) => setTimeout(resolve, 0)));
}

function PrivateShelf() {
  useQuery({ queryKey: ["private-shelf"], queryFn: () => httpClient.get("/my-list"), retry: false });
  return null;
}

describe("useSession", () => {
  it("is checking until the server answers", () => {
    leaveRequestsUnanswered();
    renderWhileChecking(<SessionProbe />);

    expect(screen.getByText("checking")).toBeInTheDocument();
  });

  it("knows the viewer the server names", async () => {
    answerRequests({ "/auth/session": replyWithData(TEST_VIEWER) });
    renderWhileChecking(<SessionProbe />);

    expect(await screen.findByText("signedIn: Chandan Kumar")).toBeInTheDocument();
    expect(requestMock.mock.calls[0]?.[0]).toMatchObject({ method: "get", withCredentials: true });
  });

  it("treats nobody signed in as a guest", async () => {
    answerRequests({ "/auth/session": replyWithData(null) });
    renderWhileChecking(<SessionProbe />);

    expect(await screen.findByText("guest")).toBeInTheDocument();
  });

  it("treats a server that cannot be reached as a guest", async () => {
    answerRequests({});
    renderWhileChecking(<SessionProbe />);

    expect(await screen.findByText("guest")).toBeInTheDocument();
  });

  it("does not ask the server again once the viewer is remembered", () => {
    answerRequests({});
    renderAsViewer(<SessionProbe />);

    expect(screen.getByText("signedIn: Chandan Kumar")).toBeInTheDocument();
    expect(requestMock).not.toHaveBeenCalled();
  });

  it("lets no answer still on its way undo a sign-out", async () => {
    let finishOldAnswer: (reply: ReturnType<typeof replyWith>) => void = () => undefined;
    answerRequests({});
    const queryClient = renderAsViewer(<SessionProbe />);
    requestMock.mockImplementation(() => new Promise((resolve) => (finishOldAnswer = resolve)));

    void queryClient.refetchQueries();
    forgetViewer(queryClient);
    finishOldAnswer(replyWithData(TEST_VIEWER));
    await letPendingWorkFinish();

    expect(screen.getByText("guest")).toBeInTheDocument();
  });
});

describe("session end", () => {
  it("forgets the viewer as soon as any request says nobody is signed in", async () => {
    answerRequests({ "/my-list": refuseWith(401, "Please sign in.") });

    renderAsViewer(
      <>
        <SessionProbe />
        <PrivateShelf />
      </>,
    );

    expect(await screen.findByText("guest")).toBeInTheDocument();
  });
});
