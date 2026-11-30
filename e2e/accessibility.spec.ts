import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The same axe check as in Storybook, but on the real pages.
// color-contrast and heading-order are off until step 7 (see PLAN.md).
const pages = ["/sl", "/sl/products", "/sl/gallery", "/sl/contact", "/en", "/de/products"];

for (const path of pages) {
  test(`${path} has no accessibility problems`, async ({ page }) => {
    await page.goto(path);

    // The products page loads its products after the first paint
    if (path.endsWith("/products")) {
      await expect(page.getByRole("heading", { level: 3 }).first()).toBeAttached();
    }

    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast", "heading-order"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
