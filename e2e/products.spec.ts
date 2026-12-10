import { expect, test } from "@playwright/test";
import { productCards } from "./helpers";

// These tests use the real products in PocketBase. They only check things
// that stay true when the client adds products: "živali" has more than 20
// products (so it has a page 2), and every page shows at most 20.

test("homepage → category → page 2 → back", async ({ page }) => {
  await page.goto("/sl");

  // The "Živali" card in the categories section
  await page
    .getByRole("link", { name: /Živali/ })
    .first()
    .click();
  await expect(page).toHaveURL("/sl/products?category=zivali");
  await expect(productCards(page)).toHaveCount(20);
  const firstProductOnPage1 = await page.getByRole("heading", { level: 3 }).first().textContent();

  await page.getByRole("button", { name: "Stran 2", exact: true }).click();
  await expect(page).toHaveURL("/sl/products?category=zivali&page=2");
  await expect(page.getByRole("heading", { level: 3 }).first()).not.toHaveText(
    firstProductOnPage1 ?? "",
  );

  // The browser's Back button goes to page 1 again
  await page.goBack();
  await expect(page).toHaveURL("/sl/products?category=zivali");
  await expect(page.getByRole("heading", { level: 3 }).first()).toHaveText(
    firstProductOnPage1 ?? "",
  );
});

test("a shared link opens the same category and page", async ({ page }) => {
  await page.goto("/sl/products?category=zivali&page=2");

  await expect(productCards(page).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Stran 2", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("choosing a category starts again on page 1", async ({ page }) => {
  await page.goto("/sl/products?page=2");
  await expect(productCards(page).first()).toBeVisible();

  // On a phone the category buttons are at the top, on a computer in the sidebar
  await page.getByRole("button", { name: "Fontane" }).locator("visible=true").click();
  await expect(page).toHaveURL("/sl/products?category=fontane");
  await expect(productCards(page).first()).toBeVisible();
});
