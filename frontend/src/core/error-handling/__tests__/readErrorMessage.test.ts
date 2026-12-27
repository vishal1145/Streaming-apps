import { ApiError } from "../ApiError";
import { InvalidServerDataError } from "../InvalidServerDataError";
import { readErrorMessage } from "../readErrorMessage";

describe("readErrorMessage", () => {
  it("explains a failed reply by its status", () => {
    expect(readErrorMessage(new ApiError(404, ""))).toBe("We could not find what you were looking for.");
    expect(readErrorMessage(new ApiError(503, ""))).toBe("The server ran into a problem. Please try again shortly.");
  });

  it("prefers the sentence the server wrote for a request it refused", () => {
    const refused = new ApiError(401, JSON.stringify({ kind: "authentication", message: "That code is not valid." }));

    expect(readErrorMessage(refused)).toBe("That code is not valid.");
  });

  it("never repeats what a crashed server said", () => {
    const crashed = new ApiError(500, JSON.stringify({ message: "connection to 10.0.0.4 refused" }));

    expect(readErrorMessage(crashed)).toBe("The server ran into a problem. Please try again shortly.");
  });

  it("explains a dropped connection and an unexpected reply", () => {
    expect(readErrorMessage(new TypeError("Failed to fetch"))).toBe("We could not reach the server.");
    expect(readErrorMessage(new InvalidServerDataError([]))).toBe("The server sent something this app did not expect.");
  });

  it("falls back to a plain sentence for anything else", () => {
    expect(readErrorMessage("boom")).toBe("Something went wrong.");
  });
});
