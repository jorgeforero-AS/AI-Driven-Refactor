// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Look for test files in both legacy and refactored folders
  testDir: '.',
  testMatch: ['legacy/**/*.spec.js', 'refactored/**/*.spec.js'],

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // Reporter to use
  reporter: 'html',

  use: {
    // Base URL not needed since we use absolute URLs
    // Collect trace when retrying the failed test
    trace: 'on-first-retry',

    // Take screenshot on failure
    screenshot: 'only-on-failure',

    // Headless mode (set to false to see the browser)
    headless: true,
  },

  // Configure browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
