import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderRoutes } from "@/test/render";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/mocks/seed";
import { AuthRoutes } from "@/types/routes";
import LoginPage from ".";

function renderLogin() {
  return renderRoutes(
    [
      { path: AuthRoutes.logIn, element: <LoginPage /> },
      { path: AuthRoutes.TwoFA, element: <h1>Enter your code</h1> },
    ],
    AuthRoutes.logIn,
  );
}

describe("LoginPage", () => {
  it("asks for an email and password before sending anything", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(await screen.findByText(/enter your email/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("shows the server's message when the password is wrong", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText("Email"), DEMO_EMAIL);
    await user.type(screen.getByLabelText("Password"), "not-the-password");
    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /email or password/i,
    );
  });

  it("goes on to the code step with the right details", async () => {
    const user = userEvent.setup();
    const { router } = renderLogin();
    await user.type(screen.getByLabelText("Email"), DEMO_EMAIL);
    await user.type(screen.getByLabelText("Password"), DEMO_PASSWORD);
    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(
      await screen.findByRole("heading", { name: "Enter your code" }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe(AuthRoutes.TwoFA);
  });
});
