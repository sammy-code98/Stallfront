import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { authApi } from "@/api/endpoints";
import { db } from "@/mocks/db";
import { renderRoutes } from "@/test/render";
import SettingsPage from ".";

const renderSettings = () =>
  renderRoutes(
    [{ path: "/dashboard/settings", element: <SettingsPage /> }],
    "/dashboard/settings",
  );

async function accountSection() {
  const heading = await screen.findByRole("heading", { name: "Your details" });
  return within(heading.closest("section")!);
}

describe("Settings: your details", () => {
  it("won't save a phone number that isn't Nigerian", async () => {
    await authApi.demoLogin();
    const user = userEvent.setup();
    renderSettings();
    const account = await accountSection();

    const phone = account.getByLabelText("Phone");
    await user.clear(phone);
    await user.type(phone, "12345");
    await user.click(account.getByRole("button", { name: "Save changes" }));

    expect(
      await account.findByText(/Enter a Nigerian mobile number/),
    ).toBeInTheDocument();
    expect(phone).toHaveAttribute("aria-invalid", "true");
    expect(db.state.users[0].phone).not.toBe("12345");
  });

  it("saves new details and resets the form to them", async () => {
    await authApi.demoLogin();
    const user = userEvent.setup();
    renderSettings();
    const account = await accountSection();

    const save = account.getByRole("button", { name: "Save changes" });
    expect(save).toBeDisabled();
    const firstName = account.getByLabelText("First name");
    await user.clear(firstName);
    await user.type(firstName, "Ngozi");
    expect(save).toBeEnabled();
    await user.click(save);

    expect(await account.findByText("No changes yet")).toBeInTheDocument();
    expect(firstName).toHaveValue("Ngozi");
    expect(db.state.users.find((u) => u.isDemo)?.firstName).toBe("Ngozi");
  });
});

describe("Settings: demo data", () => {
  it("is offered only on the demo account", async () => {
    await authApi.demoLogin();
    renderSettings();
    expect(
      await screen.findByRole("button", { name: "Reset demo data" }),
    ).toBeInTheDocument();
  });
});
