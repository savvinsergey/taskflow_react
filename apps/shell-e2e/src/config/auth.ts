import path from 'node:path';

export const AUTH_FILE = path.resolve(
  __dirname,
  '../../.auth/user.json'
);

interface Credentials {
  email: string;
  password: string;
}


export function getCredentials(): Credentials {
  const email = process.env.E2E_USER_EMAIL;
  const password = process.env.E2E_USER_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'Не заданы учётные данные для E2E-тестов'
    );
  }

  return { email, password };
}
