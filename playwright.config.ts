import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,   // login tests must run serially
  retries: 0,
  workers: 1,

  use: {
    baseURL: 'http://localhost:3000',

    // Never take screenshots automatically
    screenshot: 'off',

    // No video recording
    video: 'off',

    // Traces only on first retry (none since retries=0)
    trace: 'off',

    // Give enough time for interactive credential entry
    actionTimeout: 0,       // no timeout on actions
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Start the Nuxt dev server before running tests
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
    timeout: 30_000,
  },
})
