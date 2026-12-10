import { expect, test } from "@playwright/test";

test("a product card leads to the product's own page", async ({ page }) => {
  await page.goto("/sl/products?category=fontane");

  // The product name on the first card is a link
  const firstName = page.getByRole("heading", { level: 3 }).first().getByRole("link");
  const name = (await firstName.textContent())!.trim();
  await firstName.click();

  await expect(page).toHaveURL(/\/sl\/products\/\w+$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(name, { ignoreCase: true });
  await expect(page).toHaveTitle(new RegExp(`${name} \\| IOBI`, "i"));
  await expect(page.getByRole("link", { name: "Povpraševanje" })).toBeVisible();

  // The back link returns to the same category
  await page.getByRole("link", { name: "Fontane" }).first().click();
  await expect(page).toHaveURL(/\/sl\/products\?category=fontane/);
});

test("sharing a product link shows the product photo", async ({ page }) => {
  await page.goto("/sl/products");
  await page.getByRole("heading", { level: 3 }).first().getByRole("link").click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // The product page has its own share picture, not the general one. Next.js swaps the
  // <head> tags a moment after the page shows, and for an instant both the old general
  // tag and the new one are there, so look for the product's own tag only.
  const ogImage = page.locator('meta[property="og:image"][content*="/sl/products/"]');
  await expect(ogImage).toHaveAttribute("content", /\/sl\/products\/\w+\/opengraph-image/);
  const imageUrl = await ogImage.getAttribute("content");

  const image = await page.request.get(new URL(imageUrl!).pathname);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("an unknown product shows the 404 page", async ({ page }) => {
  const response = await page.goto("/sl/products/ne-obstaja");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Strani ni mogoče najti");
});
