import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Runs axe on every main screen, signed out and in the demo store, at
 * both project sizes. Fails on serious and critical WCAG A/AA issues.
 */

async function scan(page: Page) {
  // Let entrance motion settle so colours are measured at rest.
  await page.waitForTimeout(600);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const serious = violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => ({
      rule: v.id,
      help: v.help,
      nodes: v.nodes.slice(0, 3).map((n) => ({
        target: n.target.join(" "),
        html: n.html.slice(0, 160),
        why: n.failureSummary?.split("\n").slice(1).join(" ").slice(0, 200),
      })),
    }));
  expect(serious).toEqual([]);
}

const publicPages = [
  "/",
  "/auth/login",
  "/auth/create-account",
  "/auth/forgot-password",
  "/no-such-page",
];

for (const path of publicPages) {
  test(`signed out: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    await scan(page);
  });
}

const dashboardPages = [
  "/dashboard/home",
  "/dashboard/orders",
  "/dashboard/orders/ord_10001",
  "/dashboard/products",
  "/dashboard/products/new",
  "/dashboard/promotions",
  "/dashboard/payouts",
  "/dashboard/settings",
];

test.describe("demo store", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/auth/login");
    await page.getByRole("button", { name: "Open the demo store" }).click();
    await expect(page).toHaveURL(/dashboard\/home/);
  });

  for (const path of dashboardPages) {
    test(path, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
      // Wait for data, not skeletons.
      await expect(page.getByRole("status", { name: "Loading" })).toHaveCount(
        0,
      );
      await scan(page);
    });
  }
});
