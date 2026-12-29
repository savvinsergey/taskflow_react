import { test, expect } from '../fixtures/test';
import { getCredentials } from '../config/auth';

test.describe('Авторизация', () => {
  test('перенаправляет неавторизованного пользователя на страницу входа', async ({ page,loginPage }) => {

    await page.goto('/projects');

    await expect(page).toHaveURL((url) =>
      url.pathname === '/login' && url.searchParams.get('returnTo') === '/projects'
    );
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.emailInput).toBeEditable();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeEditable();
    await expect(loginPage.submitButton).toBeVisible();
    await expect(loginPage.submitButton).toBeEnabled();
  });

  test('показывает ошибку при некорректных учётных данных', async ({ page, loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();

    const responsePromise = page.waitForResponse((response) =>
      response.url().endsWith('/api/auth/login') &&
      response.request().method() === 'POST'
    );

    await loginPage.login('test@example.com', 'InvalidPassword123!');

    const response = await responsePromise;

    expect(response.status()).toBe(401);

    await expect(loginPage.errorAlert).toBeVisible();
    await expect(loginPage.errorAlert).toHaveText('Неверный email или пароль');
    await expect(page).toHaveURL((url) => url.pathname === '/login');
    await expect(loginPage.submitButton).toBeEnabled();
  });

  test('после авторизации возвращает пользователя на исходную страницу', async ({ page, loginPage }) => {
    const { email, password } = getCredentials();

    await page.goto('/projects');

    await expect(page).toHaveURL((url) =>
      url.pathname === '/login' && url.searchParams.get('returnTo') === '/projects'
    );
    await expect(loginPage.heading).toBeVisible();

    const responsePromise = page.waitForResponse((response) =>
      response.url().endsWith('/api/auth/login') &&
      response.request().method() === 'POST'
    );

    await loginPage.login(email, password);

    const response = await responsePromise;
    expect(response.status()).toBe(204);

    const logoutButton = page.getByRole('button', { name: 'Выйти' });
    await expect(page).toHaveURL((url) => url.pathname === '/projects');
    await expect(logoutButton).toBeVisible();

    await page.reload();

    await expect(page).toHaveURL((url) => url.pathname === '/projects');
    await expect(logoutButton).toBeVisible();
  });
});
