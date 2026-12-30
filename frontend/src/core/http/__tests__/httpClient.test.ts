import { AxiosError } from "axios";
import { answerRequests, refuseWith, replyWith, requestMock } from "@/test/fakeServer";
import { httpClient } from "../httpClient";

describe("httpClient", () => {
  it("sends every request to our API with the session cookie", async () => {
    answerRequests({ "/titles": replyWith(200, [{ id: "1" }]) });

    await expect(httpClient.get("/titles")).resolves.toMatchObject({ data: [{ id: "1" }] });
    expect(requestMock.mock.calls[0]?.[0]).toMatchObject({ baseURL: "http://localhost:4000", withCredentials: true });
  });

  it("explains a failed reply by its status", async () => {
    answerRequests({ "/titles": replyWith(404) });

    await expect(httpClient.get("/titles")).rejects.toMatchObject({
      kind: "notFound",
      status: 404,
      message: "We could not find what you were looking for.",
    });
  });

  it("prefers the sentence the server wrote for a request it refused", async () => {
    answerRequests({ "/titles": refuseWith(401, "That code is not valid.") });

    await expect(httpClient.get("/titles")).rejects.toMatchObject({
      kind: "authentication",
      message: "That code is not valid.",
    });
  });

  it("never repeats what a crashed server said", async () => {
    answerRequests({ "/titles": refuseWith(500, "connection to 10.0.0.4 refused") });

    await expect(httpClient.get("/titles")).rejects.toMatchObject({
      kind: "server",
      message: "The server ran into a problem. Please try again shortly.",
    });
  });

  it("explains a dropped connection", async () => {
    requestMock.mockRejectedValue(new AxiosError("Network Error"));

    await expect(httpClient.get("/titles")).rejects.toMatchObject({
      kind: "network",
      message: "We couldn't connect. Please check your connection and try again.",
    });
  });
});
