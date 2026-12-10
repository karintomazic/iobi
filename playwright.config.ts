import { defineConfig, devices } from "@playwright/test";

// End-to-end tests: the real site (production build) with the real PocketBase,
// clicked through in Chromium like a visitor would.
// Port 3100, so it doesn't clash with `npm run dev` on 3000.
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  // On GitHub Actions, try a failed test once more before calling it failed
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",

  use: {
    baseURL: "http://localhost:3100",
    // Saves a recording of a failed test (open it with `npx playwright show-trace`)
    trace: "retain-on-failure",
  },

  // Every test runs twice: on a computer screen and on a phone
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],

  // Builds and starts the site before the tests. If it's already running on
  // port 3100 (locally), that one is used instead.
  webServer: {
    command: "npm run build && npm run start -- --port 3100",
    url: "http://localhost:3100/sl",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // a production build needs the site's address (see src/lib/site.ts)
    env: { SITE_URL: "http://localhost:3100" },
  },
});
