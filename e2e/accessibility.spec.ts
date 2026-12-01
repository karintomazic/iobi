import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The same axe check as in Storybook, but on the real pages, in light and dark mode.
const pages = [
  "/sl",
  "/sl/products",
  "/sl/gallery",
  "/sl/contact",
  "/en",
  "/de/products",
  "/sl/ne-obstaja",
];

for (const colorScheme of ["light", "dark"] as const) {
  for (const path of pages) {
    test(`${path} (${colorScheme}) has no accessibility problems`, async ({ page }) => {
      // Reduced motion turns off the products grid's fade-in. Otherwise axe can measure
      // the text while it's still half transparent and report a contrast problem.
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);

      // The products page loads its products after the first paint
      if (path.endsWith("/products")) {
        await expect(page.getByRole("heading", { level: 3 }).first()).toBeAttached();
      }

      const results = await new AxeBuilder({ page }).analyze();

      expect(results.violations).toEqual([]);
    });
  }
}

test("the skip link jumps past the menu", async ({ page }) => {
  await page.goto("/sl/products");

  // The first Tab lands on the skip link, which is only visible while focused
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skoči na vsebino" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#content$/);
});
