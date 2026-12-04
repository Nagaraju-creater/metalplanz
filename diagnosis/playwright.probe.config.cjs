const path = require("node:path");
const { defineConfig } = require(process.env.PW_MODULE_PATH || "playwright/test");

module.exports = defineConfig({
  testDir: __dirname,
  testMatch: /hero-probe\.spec\.ts/,
  timeout: 180000,
  workers: 1,
  reporter: [["list"]],
  use: {
    channel: "chrome",
    headless: true,
    ignoreHTTPSErrors: true,
  },
});
