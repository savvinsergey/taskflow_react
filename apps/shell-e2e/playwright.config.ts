import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';
import { AUTH_FILE } from "./src/config/auth";

dotenv.config({
  path: path.resolve(__dirname, '.env.local'),
});

export default defineConfig({
  testDir: './src/tests',

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  fullyParallel: false,

  retries: process.env.CI ? 2 : 0,

  reporter: 'html',

  use: {
    baseURL: 'http://localhost:8100',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  webServer: process.env.CI
    ? [
      {
        command: 'npx nx serve api',
        cwd: path.resolve(__dirname, '../..'),
        url: 'http://localhost:3001/api',
        timeout: 120_000,
        reuseExistingServer: false,
      },
      {
        command: 'npx nx serve shell',
        cwd: path.resolve(__dirname, '../..'),
        url: 'http://localhost:8100',
        timeout: 120_000,
        reuseExistingServer: false,
      },
      {
        command: 'npx nx serve analytics',
        cwd: path.resolve(__dirname, '../..'),
        url: 'http://localhost:8101',
        timeout: 120_000,
        reuseExistingServer: false,
      },
      {
        command: 'npx nx serve projects-remote',
        cwd: path.resolve(__dirname, '../..'),
        url: 'http://localhost:8102',
        timeout: 120_000,
        reuseExistingServer: false,
      },
    ]
    : undefined,

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts$/
    },
    {
      name: 'guest',
      testMatch: /auth\.spec\.ts$/,
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'authenticated',
      testIgnore: /auth\.spec\.ts$/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: AUTH_FILE
      },
      dependencies: ['setup']
    },
  ],
});
