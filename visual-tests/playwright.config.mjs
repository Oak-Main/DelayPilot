import { defineConfig, devices } from '@playwright/test'
import { createArgosReporterOptions } from '@argos-ci/playwright/reporter'

const PORT = 4173

export default defineConfig({
  testDir: './tests',
  // Not `*.spec.*` / `*.test.*` on purpose: the repository's unit-test run (`vitest run` at the root,
  // no config file) collects those names from every folder, and would try to run this Playwright file.
  testMatch: '**/*.visual.mjs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [
    process.env.CI ? ['dot'] : ['list'],
    [
      '@argos-ci/playwright/reporter',
      // CI alone never authorizes an upload. The workflow explicitly opts each run in.
      createArgosReporterOptions({
        uploadToArgos: !!process.env.CI && process.env.ARGOS_UPLOAD === 'true',
      }),
    ],
  ],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'off',
    screenshot: 'off',
    video: 'off',
    locale: 'en-US',
    timezoneId: 'UTC',
    colorScheme: 'light',
    reducedMotion: 'reduce',
    // Argos's recommended flags for stable text rendering.
    launchOptions: { args: ['--disable-lcd-text', '--font-render-hinting=none'] },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Serves the pre-rendered Astro build (apps/web/astro.config.mjs: outDir './dist'). Every page
  // under test is a static file, so the edge worker is not needed.
  webServer: {
    command: `node serve.mjs ../apps/web/dist ${PORT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
