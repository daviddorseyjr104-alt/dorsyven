import { defineConfig, devices } from "@playwright/test";

const PORT = 3200;
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@mobile/ },
  ],
  webServer: [{
    command: "node tests/mocks/delivery-mock.mjs",
    url: "http://127.0.0.1:3299",
    reuseExistingServer: !process.env.CI,
  }, {
    // Tests run against a production build with the file adapter (submissions are
    // persisted to .data/test, git-ignored) and the email and FormSubmit adapters pointed at tests/mocks.
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
    env: {
      LEAD_ADAPTERS: "file,email,formsubmit",
      FORMSUBMIT_TO: "inbox@example.com", FORMSUBMIT_URL: "http://127.0.0.1:3299",
      RESEND_API_KEY: "re_test_mock", RESEND_API_URL: "http://127.0.0.1:3299",
      LEADS_EMAIL_TO: "inbox@example.com", LEADS_EMAIL_FROM: "Dorsyven Test <test@example.com>",
      LEADS_FILE_DIR: ".data/test", RATE_LIMIT_MAX: "25", RATE_LIMIT_WINDOW_SECONDS: "600", NEXT_PUBLIC_SITE_URL: "http://localhost:3200" },
  }],
});
