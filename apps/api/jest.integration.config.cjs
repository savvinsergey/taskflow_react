const path = require('node:path');
const { readFileSync } = require('node:fs');
const dotenv = require('dotenv');

if (process.env.CI !== 'true') {
  const loaded = dotenv.config({
    path: path.join(__dirname, '.env.test'),
    override: true,
  });

  if (loaded.error) {
    throw loaded.error;
  }
}

const databaseUrl = process.env.DATABASE_URL;

if (
  !databaseUrl ||
  new URL(databaseUrl).pathname !== '/taskflow_test'
) {
  throw new Error(
    'Интеграционные тесты разрешены только для taskflow_test'
  );
}

process.env.NODE_ENV = 'test';

const swcConfig = JSON.parse(
  readFileSync(path.join(__dirname, '.spec.swcrc'), 'utf8')
);

module.exports = {
  displayName: 'api-integration',
  rootDir: __dirname,
  testEnvironment: 'node',
  testMatch: ['<rootDir>/test/**/*.integration.spec.ts'],
  transformIgnorePatterns: ["/node_modules/(?!@nestjs/(event-emitter|config)/)"],
  transform: {
    '^.+\\.[tj]s$': [
      '@swc/jest',
      {
        ...swcConfig,
        swcrc: false,
        module: {
          type: 'commonjs',
        },
      },
    ],
  },
  globalSetup: '<rootDir>/test/global-setup.cjs',
  maxWorkers: 1,
  testTimeout: 15000,
};
