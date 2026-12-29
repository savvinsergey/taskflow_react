import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Пароль', { exact: true });

    this.submitButton = page.getByRole('button', { name: 'Войти' });
    this.errorAlert = page.getByRole('alert');

    this.heading = page.getByRole('heading', { name: 'Вход в систему' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
