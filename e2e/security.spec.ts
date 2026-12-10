import { expect, test, type Page } from "@playwright/test";
import { productCards } from "./helpers";

test("every page sends the security headers", async ({ request }) => {
  const response = await request.get("/sl");
  const headers = response.headers();

  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});

/** Collects every message the browser writes when the security policy blocks something. */
function watchForBlocked(page: Page) {
  const blocked: string[] = [];
  page.on("console", (message) => {
    if (message.text().includes("Content Security Policy")) {
      blocked.push(message.text());
    }
  });
  return blocked;
}

for (const path of ["/sl", "/sl/gallery", "/sl/contact"]) {
  test(`the security policy blocks nothing on ${path}`, async ({ page }) => {
    const blocked = watchForBlocked(page);

    await page.goto(path);
    await page.waitForLoadState("networkidle");

    expect(blocked).toEqual([]);
  });
}

// The products page asks PocketBase for products from the browser, and the lightbox
// loads the big photo straight from PocketBase: both have to be allowed.
test("the security policy lets products and the lightbox load from PocketBase", async ({
  page,
}) => {
  const blocked = watchForBlocked(page);

  await page.goto("/sl/products");
  await expect(productCards(page).first()).toBeVisible();

  await page.getByRole("heading", { level: 3 }).first().getByRole("link").click();
  await expect(page).toHaveURL(/\/sl\/products\/\w+$/);
  await page.getByRole("main").getByRole("button").first().click();
  await expect(page.locator(".pswp img").first()).toBeVisible();
  await page.waitForLoadState("networkidle");

  expect(blocked).toEqual([]);
});
