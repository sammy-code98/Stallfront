import { expect, test, type Page } from "@playwright/test";

/**
 * The whole seller journey on a fresh account: sign up, onboard, get
 * approved, add a product, then fulfil the first order that comes in.
 */

const photo = new URL("./fixtures/photo.png", import.meta.url).pathname;

const saveAndContinue = (page: Page) =>
  page.getByRole("button", { name: /Save and (continue|review)/ }).click();

async function choose(page: Page, field: string, option: string) {
  const trigger = page.getByRole("button", { name: new RegExp(field) }).first();
  const listbox = page.getByRole("listbox");
  // A click that lands mid re-render can leave the list closed; try again.
  await expect(async () => {
    if (!(await listbox.isVisible())) await trigger.click();
    await expect(listbox).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
  await listbox.getByRole("option", { name: option, exact: true }).click();
  await expect(listbox).toBeHidden();
}

test.beforeEach(async ({ page }) => {
  // Approval and the first order arrive after 2 s instead of 30 s and 20 s.
  await page.addInitScript(() => localStorage.setItem("sf:fast", "1"));
});

test("a new seller goes from sign-up to a delivered order", async ({
  page,
}) => {
  await test.step("sign up and confirm the email", async () => {
    await page.goto("/auth/create-account");
    await page.getByLabel("First name").fill("Ada");
    await page.getByLabel("Last name").fill("Eze");
    await page.getByLabel("Email").fill(`ada.${Date.now()}@example.com`);
    await page.locator("#phone").click();
    await page.keyboard.press("End");
    await page.locator("#phone").pressSequentially("8031234567");
    await page.getByLabel("Password", { exact: true }).fill("market2024");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page).toHaveURL(/create-account\/verify/);
    // The demo shows the code instead of emailing it.
    await page.getByRole("button", { name: "Use code" }).click();
  });

  await test.step("choose an individual account", async () => {
    await expect(page).toHaveURL(/account-type/);
    await page.getByLabel(/Individual seller/).check();
    await page.getByRole("button", { name: "Continue" }).click();
  });

  await test.step("fill in every onboarding step", async () => {
    await expect(page).toHaveURL(/onboarding\/personalDetails/);
    await page.getByLabel("Date of birth").fill("1992-03-14");
    await choose(page, "Gender", "Female");
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/address/);
    await page.getByLabel("Street address").fill("14 Ogunlana Drive");
    await page.getByLabel("City or town").fill("Surulere");
    await choose(page, "State", "Lagos");
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/identity/);
    await choose(page, "ID type", "International passport");
    await page.getByLabel("ID number").fill("A12345678");
    await page.getByLabel("Front of your ID").setInputFiles(photo);
    await expect(page.getByText("photo.png")).toBeVisible();
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/storeInfo/);
    await page.getByLabel("Store name").fill("Ada's Pantry");
    await choose(page, "Main category", "Food & Drink");
    await page
      .getByLabel("About your store")
      .fill("Small-batch pepper blends and spice mixes, made in Surulere.");
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/storeContact/);
    await page.getByLabel("Street address").fill("14 Ogunlana Drive");
    await page.getByLabel("City or town").fill("Surulere");
    await choose(page, "State", "Lagos");
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/tax/);
    await page
      .getByRole("radiogroup", { name: /NAFDAC/ })
      .getByRole("radio", { name: "No" })
      .check();
    await page
      .getByRole("radiogroup", { name: /VAT/ })
      .getByRole("radio", { name: "No" })
      .check();
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/payment/);
    await choose(page, "Bank", "GTBank");
    await page.getByLabel("Account number").fill("0123456789");
    await page.getByLabel("Account name").fill("Ada Eze");
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/shipping/);
    await choose(page, "Dispatch time", "1 to 2 working days");
    await choose(page, "Where you deliver", "Anywhere in Nigeria");
    await choose(page, "Returns policy", "Exchanges only");
    await saveAndContinue(page);

    await expect(page).toHaveURL(/onboarding\/review/);
    await page.getByRole("button", { name: "Submit for review" }).click();
  });

  await test.step("wait for approval", async () => {
    await expect(page).toHaveURL(/dashboard\/home/);
    await expect(
      page.getByRole("heading", { name: "Ada's Pantry is under review" }),
    ).toBeVisible();
    // The dashboard re-checks every few seconds and unlocks by itself.
    await expect(
      page.getByRole("link", { name: "Add your first product" }),
    ).toBeVisible({ timeout: 20_000 });
  });

  await test.step("add a product", async () => {
    await page.goto("/dashboard/products/new");
    await page.getByLabel("Name", { exact: true }).fill("Suya Pepper Blend");
    await page.locator("input[type=file]").setInputFiles(photo);
    await expect(page.getByRole("img", { name: "Photo 1" })).toBeVisible();
    await choose(page, "Category", "Food & Drink");
    await page.getByLabel("Price", { exact: true }).fill("3,500");
    await page.getByLabel("SKU").fill("suya-01");
    await page.getByLabel("In stock").fill("20");
    await page.getByRole("button", { name: "Add product" }).click();
    await expect(page).toHaveURL(/dashboard\/products\/prd_/);
  });

  await test.step("fulfil the first order", async () => {
    // The first order arrives shortly after the product goes live.
    await expect(async () => {
      await page.goto("/dashboard/orders");
      await expect(
        page.getByRole("link", { name: /SF-\d+/ }).first(),
      ).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 20_000 });
    await page
      .getByRole("link", { name: /SF-\d+/ })
      .first()
      .click();

    for (const [action, status] of [
      ["Accept order", "processing"],
      ["Mark as shipped", "shipped"],
      ["Mark as delivered", "delivered"],
    ]) {
      await page.getByRole("button", { name: action }).click();
      await expect(
        page.getByText(new RegExp(`is now ${status}`)),
      ).toBeVisible();
    }
    // Delivered is the end of the road: no next step is offered.
    await expect(
      page.getByRole("button", { name: /Accept|Mark as/ }),
    ).toHaveCount(0);
  });
});
