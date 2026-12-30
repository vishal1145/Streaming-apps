import { answerRequests, replyWith, replyWithData, requestsTo } from "@/test/fakeServer";
import { api } from "../api";

const _VIDEO_ID = "0190a1b2";

describe("api", () => {
  it("hands back exactly the data the backend sent", async () => {
    answerRequests({ "/me/my-list": replyWithData(["title-1"]) });

    await expect(api.get("/me/my-list")).resolves.toEqual(["title-1"]);
  });

  it("fills the address and sends the body", async () => {
    const address = `/playback/sessions/${_VIDEO_ID}/beat`;
    answerRequests({ [address]: replyWith(204) });

    const request = { path: { sessionId: _VIDEO_ID }, body: { positionSeconds: 12 } };
    await expect(api.post("/playback/sessions/{sessionId}/beat", request)).resolves.toBeUndefined();
    expect(requestsTo(address)[0]?.data).toBe(JSON.stringify({ positionSeconds: 12 }));
  });

  it("refuses an answer that is not in our reply shape", async () => {
    answerRequests({ "/me/my-list": replyWith(200, "<html></html>") });

    await expect(api.get("/me/my-list")).rejects.toMatchObject({ kind: "validation" });
  });
});
