import { expect, test } from "@playwright/test";
import { clickMenuLink, switchLanguage } from "./helpers";

test("URLs without a language go to Slovenian", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/sl");

  // Old links and bookmarks keep their ?query
  await page.goto("/products?category=zivali");
  await expect(page).toHaveURL("/sl/products?category=zivali");
});

test("switching the language keeps the page and the filter", async ({ page, isMobile }) => {
  await page.goto("/sl/products?category=zivali");
  await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();

  await switchLanguage(page, "en", isMobile);
  await expect(page).toHaveURL("/en/products?category=zivali");
  await expect(page).toHaveTitle("Products | IOBI");
});

test("links keep the language", async ({ page, isMobile }) => {
  await page.goto("/de");

  await clickMenuLink(page, "Galerie", isMobile);
  await expect(page).toHaveURL("/de/gallery");

  await clickMenuLink(page, "Kontakt", isMobile);
  await expect(page).toHaveURL("/de/contact");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
});

test("an unknown page shows the 404 page", async ({ page }) => {
  const response = await page.goto("/sl/does-not-exist");
  expect(response?.status()).toBe(404);
});
