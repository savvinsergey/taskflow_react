const path = require('node:path');
const { execFileSync } = require('node:child_process');

module.exports = async function globalSetup() {
  const databaseUrl = process.env.DATABASE_URL;

  if (
      !databaseUrl ||
      new URL(databaseUrl).pathname !== '/taskflow_test'
  ) {
    throw new Error('Неверная база для интеграционных тестов');
  }

  const prismaCliPath = path.join(
      path.dirname(require.resolve('prisma/package.json')),
      'build',
      'index.js'
  );

  execFileSync(
      process.execPath,
      [
        prismaCliPath,
        'migrate',
        'deploy',
        '--config',
        'prisma7.config.ts',
      ],
      {
        cwd: path.resolve(__dirname, '..'),
        env: process.env,
        stdio: 'inherit',
      }
  );
};
