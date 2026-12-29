import { test as setup, expect } from '../fixtures/test';
import { AUTH_FILE, getCredentials } from '../config/auth';

setup('авторизация пользователя', async ({ page, loginPage }) => {
  const { email, password } = getCredentials();

  await loginPage.goto();

  await expect(page).toHaveURL((url) => {
    return url.pathname === '/login';
  });

  await expect(loginPage.heading).toBeVisible();

  const responsePromise = page.waitForResponse((response) =>
    response.url().endsWith('/api/auth/login') &&
    response.request().method() === 'POST'
  );

  await loginPage.login(email, password);

  const response = await responsePromise;

  expect(response.status()).toBe(204);

  const buttonExit = page.getByRole('button', { name: 'Выйти' });

  await expect(buttonExit).toBeVisible();

  await page.context().storageState({
    path: AUTH_FILE,
  });
});
