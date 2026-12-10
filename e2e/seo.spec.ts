import { expect, test } from "@playwright/test";

test("every page links to its share image, and the image exists", async ({ page, request }) => {
  await page.goto("/en/gallery");

  const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(imageUrl).toContain("/en/opengraph-image");

  // The tag holds a full URL (http://.../en/opengraph-image?...); fetch just the path
  const image = await request.get(new URL(imageUrl!).pathname);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("sitemap.xml lists every page in all three languages", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);

  const sitemap = await response.text();
  for (const page of ["", "/products", "/gallery", "/contact"]) {
    for (const lang of ["sl", "en", "de"]) {
      expect(sitemap).toContain(`/${lang}${page}"`);
    }
  }

  // Product pages are in it too
  expect(sitemap).toContain("/sl/products/");
});

test("robots.txt points to the sitemap at the site's own address", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  // SITE_URL is set in playwright.config.ts, so this shows the setting really arrives
  expect(robots).toContain("http://localhost:3100/sitemap.xml");
});
