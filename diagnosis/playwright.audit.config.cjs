/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require(process.env.PW_MODULE_PATH || "playwright/test");

module.exports = defineConfig({
  testDir: __dirname,
  testMatch: /hero-audit\.spec\.ts/,
  timeout: 120000,
  workers: 1,
  reporter: [["list"]],
  use: {
    channel: "chrome",
    headless: true,
    ignoreHTTPSErrors: true,
  },
});
