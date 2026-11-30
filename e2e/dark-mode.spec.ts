import { expect, test } from "@playwright/test";

// There's no toggle: the site follows the visitor's system setting
// (prefers-color-scheme). Playwright can pretend the system is light or dark.

function pageBackground() {
  return getComputedStyle(document.body).backgroundColor;
}

test("follows the system's light or dark setting", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/sl");
  const light = await page.evaluate(pageBackground);

  await page.emulateMedia({ colorScheme: "dark" });
  // The body fades between colours (transition-colors), so wait for it to change
  await expect.poll(() => page.evaluate(pageBackground)).not.toBe(light);
});
