import { expect, test } from "@playwright/test";

test("an unknown page shows the 404 page in the right language", async ({ page }) => {
  const response = await page.goto("/sl/ta-stran-ne-obstaja");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Strani ni mogoče najti");
  await expect(page).toHaveTitle("Strani ni mogoče najti | IOBI");

  // The menu is still there, and the button leads back home
  await expect(page.getByRole("navigation", { name: "Glavna navigacija" })).toBeVisible();
  await page.getByRole("link", { name: "Na domačo stran" }).click();
  await expect(page).toHaveURL(/\/sl$/);
});

test("the 404 page is in English under /en", async ({ page }) => {
  const response = await page.goto("/en/does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
});
