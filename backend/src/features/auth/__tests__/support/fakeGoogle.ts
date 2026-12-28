import { vi } from "vitest";

const TOKEN_ADDRESS = "https://oauth2.googleapis.com/token";
const GOOGLE_USER_ID_FIELD = "sub";

export function answerAsGoogle(email = "google.viewer@example.com") {
  const google = {
    lastCodeVerifier: "",
    profile: {
      [GOOGLE_USER_ID_FIELD]: `google-${email}`,
      email,
      email_verified: true,
      name: "Google Viewer",
      picture: "https://lh3.googleusercontent.com/a/photo",
    },
  };

  vi.stubGlobal("fetch", async (address: string, request?: { body?: URLSearchParams }) => {
    if (address !== TOKEN_ADDRESS) return Response.json(google.profile);
    google.lastCodeVerifier = request?.body?.get("code_verifier") ?? "";
    return Response.json({ access_token: "google-access-token" });
  });

  return google;
}
