import { test, expect } from '../fixtures/test';
import type { Project } from "contracts";

test.describe('Проекты', () => {
  test('открывает проекты без повторной авторизации', async ({ page }) => {
    await page.goto('/projects');

    await expect(page).toHaveURL((url) => {
      return url.pathname === '/projects';
    });

    await expect(
      page.getByRole('button', { name: 'Выйти' })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', { name: 'Управление проектами' })
    ).toBeVisible();

    await expect(
      page.getByLabel('Поиск проектов')
    ).toBeVisible();
  });

  test('отображает созданный через API проект', async ({
    projectsPage,
    project,
  }) => {
    await projectsPage.goto();

    await projectsPage.searchInput.fill(project.name);

    await expect(
      projectsPage.getProjectHeading(project.name)
    ).toBeVisible();
  });

  test('создаёт проект через UI', async ({
     page,
     projectsPage,
     trackProject,
   }) => {
    const name = `E2E Project ${crypto.randomUUID()}`;
    const description = 'Создан через пользовательский интерфейс';

    await projectsPage.goto();

    const responsePromise = page.waitForResponse((response) =>
      response.url().endsWith('/api/projects') &&
      response.request().method() === 'POST'
    );

    await projectsPage.createProject(name, description);

    const response = await responsePromise;

    expect(response.status()).toBe(201);

    const project: Project = await response.json();

    trackProject(project.id);

    expect(project.name).toEqual(name);
    expect(project.description).toEqual(description);

    await projectsPage.searchInput.fill(name);

    await expect(projectsPage.getProjectHeading(name)).toBeVisible();

    await expect(projectsPage.nameInput).not.toBeVisible();
  });

  test('редактирует существующий проект', async ({
   page,
   projectsPage,
   project,
  }) => {
    const newName = `Updated ${project.name}`;
    const description = 'Обновлённое описание';

    await projectsPage.goto();

    await projectsPage.searchInput.fill(project.name);

    const responsePromise = page.waitForResponse((response) =>
      response.url().endsWith(`/api/projects/${project.id}`) &&
      response.request().method() === 'PATCH'
    );

    await projectsPage.editProject(project.name, newName, description);

    const response = await responsePromise;
    const newProject: Project = await response.json();

    expect(response.status()).toBe(200);

    expect(project.id).toEqual(newProject.id);
    expect(newProject.version).toBe(project.version + 1);
    expect(newName).toEqual(newProject.name);
    expect(description).toEqual(newProject.description);

    await projectsPage.searchInput.fill(newProject.name);

    await expect(projectsPage.getProjectHeading(newProject.name)).toBeVisible();
    await expect(projectsPage.getProjectHeading(project.name)).not.toBeVisible();

    await expect(projectsPage.nameInput).not.toBeVisible();
  });

  test('удаляет существующий проект', async ({
   page,
   projectsPage,
   project,
  }) => {
    await projectsPage.goto();

    await projectsPage.searchInput.fill(project.name);
    await expect(projectsPage.getProjectHeading(project.name)).toBeVisible();

    const responsePromise = page.waitForResponse((response) =>
      response.url().endsWith(`/api/projects/${project.id}`) &&
      response.request().method() === 'DELETE'
    );

    await projectsPage.deleteProject(project.name);

    const response = await responsePromise;

    expect(response.status()).toBe(204);

    await expect(
      projectsPage.getProjectHeading(project.name)
    ).toHaveCount(0);
  });
});
