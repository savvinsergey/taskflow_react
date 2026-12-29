import type { Page, Locator } from '@playwright/test';

export class ProjectsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly submitButton: Locator;
  readonly searchInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.nameInput = page.getByLabel('Название проекта');
    this.descriptionInput = page.getByLabel('Описание');
    this.searchInput = page.getByLabel('Поиск проектов');

    this.createButton = page.getByRole('button', { name: 'Создать проект', exact: true });
    this.submitButton = page.getByRole('button', { name: 'Создать', exact: true });
    this.saveButton = page.getByRole('button', { name: 'Сохранить', exact: true });

    this.heading = this.getProjectHeading('Управление проектами');
  }

  async goto(): Promise<void> {
    await this.page.goto('/projects');
  }

  async createProject(
    name: string,
    description: string
  ): Promise<void> {
    await this.createButton.click();
    await this.fillProjectForm(name, description);
    await this.submitButton.click();
  }

  getProjectHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }

  getProjectCard(name: string): Locator {
    return this.page.getByRole('article').filter({
      has: this.getProjectHeading(name),
    });
  }

  async editProject(
    currentName: string,
    newName: string,
    description: string
  ): Promise<void> {
    await this.openEditProject(currentName)
    await this.fillProjectForm(newName, description);
    await this.saveProject();
  }

  async openEditProject(name: string): Promise<void> {
    const card = this.getProjectCard(name);

    await card.getByRole('button', {
      name: 'Редактировать',
    }).click();
  }

  async fillProjectForm(
    name: string,
    description: string
  ): Promise<void>{
    await this.nameInput.fill(name);
    await this.descriptionInput.fill(description);
  }

  async saveProject(): Promise<void> {
    await this.saveButton.click();
  }

  async deleteProject(name: string): Promise<void> {
    const card = this.getProjectCard(name);

    await card.getByRole('button', {
      name: 'Удалить',
    }).click();
  }
}
