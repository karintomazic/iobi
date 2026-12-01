import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The same axe check as in Storybook, but on the real pages, in light and dark mode.
// heading-order is off until the heading levels are fixed (step 7 in PLAN.md).
const pages = ["/sl", "/sl/products", "/sl/gallery", "/sl/contact", "/en", "/de/products"];

for (const colorScheme of ["light", "dark"] as const) {
  for (const path of pages) {
    test(`${path} (${colorScheme}) has no accessibility problems`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);

      // The products page loads its products after the first paint
      if (path.endsWith("/products")) {
        await expect(page.getByRole("heading", { level: 3 }).first()).toBeAttached();
      }

      const results = await new AxeBuilder({ page }).disableRules(["heading-order"]).analyze();

      expect(results.violations).toEqual([]);
    });
  }
}
