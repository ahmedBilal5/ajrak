import { defineConfig } from "playwright/test";

// Screenshots only match when fonts and rendering do, so CI takes them in the
// Playwright Docker image (see .github/workflows/ci.yml). Run against `pnpm storybook:build`.
const port = 6106;

export default defineConfig({
  testDir: ".",
  outputDir: "./test-results",
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "./report", open: "never" }]],
  expect: {
    // threshold is the color distance (0 to 1) at which a pixel counts as changed.
    // Playwright's default, 0.2, lets a gray move by about 20 steps unnoticed, which
    // missed theme color changes. 0.02 catches a move of about 6 steps; rendering in
    // the Playwright image is stable enough that this doesn't flake.
    toHaveScreenshot: { animations: "disabled", caret: "hide", scale: "css", threshold: 0.02 },
  },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    browserName: "chromium",
    viewport: { width: 1200, height: 800 },
    deviceScaleFactor: 1,
    locale: "en-US",
    timezoneId: "UTC",
  },
  webServer: {
    command: `node serve-static.mjs ../../storybook-static ${port}`,
    url: `http://127.0.0.1:${port}/index.json`,
    reuseExistingServer: false,
  },
});
