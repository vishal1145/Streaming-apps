import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { act, render, screen } from "@testing-library/react";
import { forgetViewer, rememberViewer, useSession } from "@/core/auth";
import { httpClient } from "@/core/http";
import { createQueryClient } from "@/core/query";
import { answerRequests, requestMock, leaveRequestsUnanswered, replyWith } from "@/test/fakeServer";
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
    answerRequests({ "/auth/session": replyWith(200, { user: TEST_VIEWER }) });
    renderWhileChecking(<SessionProbe />);

    expect(await screen.findByText("signedIn: Chandan Kumar")).toBeInTheDocument();
    expect(requestMock.mock.calls[0]?.[0]).toMatchObject({ method: "get", withCredentials: true });
  });

  it("treats nobody signed in as a guest", async () => {
    answerRequests({ "/auth/session": replyWith(200, { user: null }) });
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
    finishOldAnswer(replyWith(200, { user: TEST_VIEWER }));
    await letPendingWorkFinish();

    expect(screen.getByText("guest")).toBeInTheDocument();
  });
});

describe("createQueryClient", () => {
  it("forgets the viewer as soon as any request says nobody is signed in", async () => {
    answerRequests({ "/my-list": replyWith(401, { code: "SIGN_IN_REQUIRED", message: "Please sign in." }) });
    const queryClient = createQueryClient();
    rememberViewer(queryClient, TEST_VIEWER);

    render(
      <QueryClientProvider client={queryClient}>
        <SessionProbe />
        <PrivateShelf />
      </QueryClientProvider>,
    );

    expect(await screen.findByText("guest")).toBeInTheDocument();
  });
});
