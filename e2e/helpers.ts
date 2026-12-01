import { expect, type Page } from "@playwright/test";

/** Every product card has one "Povpraševanje" (inquire) link. */
export function productCards(page: Page) {
  return page.getByRole("link", { name: "Povpraševanje" });
}

/**
 * Clicks a link in the header. On a phone the links are behind the ☰ button,
 * so the menu is opened first.
 */
export async function clickMenuLink(page: Page, name: string, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: /meni|menu|menü/i }).click();
    await page.getByRole("dialog").getByRole("link", { name }).click();
  } else {
    await page.getByRole("banner").getByRole("link", { name }).click();
  }
}

/** Clicks sl/en/de in the header (in the menu on a phone). */
export async function switchLanguage(page: Page, code: string, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: /meni|menu|menü/i }).click();
    await page.getByRole("dialog").getByRole("button", { name: code, exact: true }).click();
  } else {
    await page.getByRole("banner").getByRole("button", { name: code, exact: true }).click();
  }
  await expect(page.locator("html")).toHaveAttribute("lang", code);
}
