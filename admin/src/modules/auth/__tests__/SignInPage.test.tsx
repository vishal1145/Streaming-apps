import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { apiUrl } from "@test/apiUrl";
import { renderWithProviders } from "@test/renderWithProviders";
import { server } from "@test/server";
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it } from "vitest";
import { useSessionStore } from "@/core/auth";
import { SignInPage } from "../pages/SignInPage";

const ADMIN = { id: "1", email: "asha@kissa.test", displayName: "Asha Rao", role: "ADMIN" as const };

describe("SignInPage", () => {
  beforeEach(() => useSessionStore.getState().clear());

  it("rejects an email that is not valid without calling the server", async () => {
    renderWithProviders(<SignInPage />);

    await userEvent.type(screen.getByLabelText("Email"), "not-an-email");
    await userEvent.click(screen.getByRole("button", { name: "Send sign-in code" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Enter a valid email address");
  });

  it("asks for the code after the email is accepted, then signs the admin in", async () => {
    server.use(
      http.post(apiUrl("/auth/email/request-code"), () => new HttpResponse(null, { status: 204 })),
      http.post(apiUrl("/auth/email/verify-code"), () => HttpResponse.json({ data: ADMIN })),
    );
    renderWithProviders(<SignInPage />);

    await userEvent.type(screen.getByLabelText("Email"), ADMIN.email);
    await userEvent.click(screen.getByRole("button", { name: "Send sign-in code" }));
    await userEvent.type(await screen.findByLabelText("Sign-in code"), "123456");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => expect(useSessionStore.getState().user).toEqual(ADMIN));
  });

  it("tells a signed-in viewer they have no access", () => {
    useSessionStore.getState().establish({ ...ADMIN, role: "VIEWER" });
    renderWithProviders(<SignInPage />);

    expect(screen.getByRole("alert")).toHaveTextContent("does not have access");
  });
});
