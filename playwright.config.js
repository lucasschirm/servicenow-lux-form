import {defineConfig, devices} from '@playwright/test';

// Browser tests against a running `pnpm dev`, which needs an instance sign-in,
// so they run locally only. Traces and screenshots stay off: they would record
// the instance address and the session.
export default defineConfig({
  testDir: 'e2e',
  testMatch: '**/*.spec.js',
  // The specs share one instance.
  workers: 1,
  timeout: 90_000,
  expect: {timeout: 30_000},
  reporter: 'list',
  use: {
    baseURL: process.env.LUXFORM_BASE_URL || 'http://localhost',
    trace: 'off',
    screenshot: 'off',
    video: 'off'
  },
  projects: [{name: 'chromium', use: {...devices['Desktop Chrome']}}]
});
