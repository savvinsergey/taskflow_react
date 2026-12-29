import { test, expect } from '../fixtures/test';
import { ProjectsPage } from '../pages/projects.page';
import type {Project} from "contracts";

test('синхронизирует изменения проекта между вкладками', async ({
  page,
  context,
  projectsPage,
  project,
}) => {
  const secondPage = await context.newPage();
  const secondProjectsPage = new ProjectsPage(secondPage);
  const newName = `Updated ${project.name}`;
  const description = 'Обновлённое описание';

  await Promise.all([
    projectsPage.goto(),
    secondProjectsPage.goto(),
  ]);

  await expect(
    page.getByRole('status').filter({ hasText: 'В сети' })
  ).toBeVisible();

  await expect(
    secondPage.getByRole('status').filter({ hasText: 'В сети' })
  ).toBeVisible();

  await projectsPage.searchInput.fill(project.name);
  await secondProjectsPage.searchInput.fill(project.name);

  await expect(projectsPage.getProjectHeading(project.name)).toBeVisible();
  await expect(secondProjectsPage.getProjectHeading(project.name)).toBeVisible();

  const responsePromise = page.waitForResponse((response) =>
    response.url().endsWith(`/api/projects/${project.id}`) &&
    response.request().method() === 'PATCH'
  );

  await projectsPage.editProject(project.name, newName, description);

  const response = await responsePromise;
  const newProject: Project = await response.json();

  expect(response.status()).toBe(200);

  await projectsPage.searchInput.fill(newProject.name);
  await expect(projectsPage.getProjectHeading(newProject.name)).toBeVisible();

  await expect(secondProjectsPage.getProjectHeading(newProject.name)).toBeVisible({ timeout: 10_000 });
  await expect(secondProjectsPage.getProjectHeading(project.name)).toHaveCount(0);
});
