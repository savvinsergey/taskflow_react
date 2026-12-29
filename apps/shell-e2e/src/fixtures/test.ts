import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProjectsPage } from "../pages/projects.page";
import { ProjectsApi } from '../api/projects.api';
import type { Project } from 'contracts';
import {getCredentials} from "../config/auth";

interface ProjectConflict {
  firstName: string;
  secondName: string;
  serverVersion: number;
}

interface Fixtures {
  loginPage: LoginPage;
  projectsPage: ProjectsPage;
  projectsApi: ProjectsApi;
  project: Project;
  trackProject: (id: Project['id']) => void;

  secondPage: Page;
  secondProjectsPage: ProjectsPage;

  projectConflict: ProjectConflict;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },
  projectsPage: async ({ page }, use) => {
    const projectsPage = new ProjectsPage(page);

    await use(projectsPage);
  },
  projectsApi: async ({ page }, use) => {
    const projectsApi = new ProjectsApi(page.request);

    await use(projectsApi);
  },
  project: async ({ projectsApi }, use) => {
    const project = await projectsApi.create({ name: `E2E Project ${crypto.randomUUID()}`, description: 'Test description' });

    await use(project);

    await projectsApi.delete(project.id);
  },
  trackProject: async ({ projectsApi }, use) => {
    const ids = new Set<Project['id']>();

    await use((id: Project['id']) => ids.add(id));

    for (const id of ids) {
      await projectsApi.delete(id);
    }
  },
  secondPage: async ({ browser, baseURL }, use) => {
    const context = await browser.newContext({
      baseURL,
      storageState: {
        cookies: [],
        origins: [],
      },
    });

    try {
      const secondPage = await context.newPage();
      const secondLoginPage = new LoginPage(secondPage);

      const { email, password } = getCredentials();

      await secondLoginPage.goto();
      await secondLoginPage.login(email, password);

      await expect(
        secondPage.getByRole('button', { name: 'Выйти' })
      ).toBeVisible();

      await use(secondPage);
    } finally {
      await context.close();
    }
  },
  secondProjectsPage: async ({ secondPage }, use) => {
    const secondProjectsPage = new ProjectsPage(secondPage);

    await use(secondProjectsPage);
  },

  projectConflict: async ({
    page,
    secondPage,
    projectsPage,
    secondProjectsPage,
    project,
  }, use) => {
    const firstName = `First ${project.name}`;
    const secondName = `Second ${project.name}`;

    await projectsPage.goto();
    await projectsPage.searchInput.fill(project.name);

    await projectsPage.openEditProject(project.name);
    await projectsPage.fillProjectForm(firstName, project.description);

    await secondProjectsPage.goto();
    await secondProjectsPage.searchInput.fill(project.name);

    await secondProjectsPage.openEditProject(project.name);
    await secondProjectsPage.fillProjectForm(secondName, project.description);

    const responsePromise = page.waitForResponse((response) =>
      response.url().endsWith(`/api/projects/${project.id}`) &&
      response.request().method() === 'PATCH'
    );

    await projectsPage.saveProject();

    const response = await responsePromise;
    const newProject: Project = await response.json();

    expect(response.status()).toBe(200);
    expect(newProject.version).toBe(project.version + 1);


    const secondResponsePromise = secondPage.waitForResponse((response) =>
      response.url().endsWith(`/api/projects/${project.id}`) &&
      response.request().method() === 'PATCH'
    );

    await secondProjectsPage.saveProject();

    const secondResponse = await secondResponsePromise;

    expect(secondResponse.status()).toBe(409);

    const secondResponseBody = await secondResponse.json();

    expect(secondResponseBody.code).toBe('PROJECT_VERSION_CONFLICT');
    expect(secondResponseBody.currentProject.name).toBe(firstName);
    expect(secondResponseBody.currentProject.version).toBe(project.version + 1);

    expect(response.request().postDataJSON().version)
      .toBe(project.version);

    expect(secondResponse.request().postDataJSON().version)
      .toBe(project.version);

    await use({
      firstName,
      secondName,
      serverVersion: project.version + 1,
    });
  },
});

export { expect } from '@playwright/test';
