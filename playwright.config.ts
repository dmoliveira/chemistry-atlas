import { defineConfig } from '@playwright/test'

const external = process.env.ATLAS_URL
const baseURL = external ?? 'http://127.0.0.1:4187/'

export default defineConfig({
  testDir: './e2e',
  timeout: external ? 90_000 : 35_000,
  expect: { timeout: external ? 15_000 : 6000 },
  retries: process.env.CI ? 1 : 0,
  workers: external ? 2 : 3,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure', channel: process.env.ATLAS_CHANNEL || undefined },
  webServer: external
    ? undefined
    : {
        command: 'npm run preview -- --port 4187 --strictPort',
        url: baseURL,
        reuseExistingServer: false,
      },
})
