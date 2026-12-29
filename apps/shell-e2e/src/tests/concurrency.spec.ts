import {expect, test} from "../fixtures/test";

test.describe('Конфликты', () => {
  test('обнаруживает конфликт версий проекта', async ({
    secondPage,
    secondProjectsPage,
    projectConflict,
  }) => {
    await expect(
      secondPage.getByRole('heading', {
        name: 'Обнаружены изменения',
      })
    ).toBeVisible();

    await expect(
      secondPage.getByRole('button', {
        name: 'Загрузить актуальные данные',
      })
    ).toBeVisible();

    await expect(
      secondPage.getByRole('button', {
        name: 'Сохранить мои изменения',
      })
    ).toBeVisible();

    await expect(
      secondProjectsPage.nameInput
    ).toHaveValue(projectConflict.secondName);
  });

  test('загружает актуальную версию проекта при конфликте', async ({
    secondPage,
    secondProjectsPage,
    projectConflict,
  }) => {
    const applyActualDataButton = secondPage.getByRole('button', {
      name: 'Загрузить актуальные данные',
    });

    await applyActualDataButton.click();

    await expect(
      secondPage.getByRole('heading', {
        name: 'Обнаружены изменения',
      })
    ).not.toBeVisible();

    await expect(
      secondProjectsPage.nameInput
    ).toHaveValue(projectConflict.firstName);

    await expect(secondProjectsPage.nameInput).toBeVisible();
    await expect(secondProjectsPage.saveButton).toBeEnabled();
  });

  test('сохраняет свои изменения поверх серверной версии', async ({
    secondPage,
    secondProjectsPage,
    projectConflict,
    project,
  }) => {
    const saveMyChangesButton = secondPage.getByRole('button', {
      name: 'Сохранить мои изменения',
    });

    const responsePromise = secondPage.waitForResponse((response) =>
      response.url().endsWith(`/api/projects/${project.id}`) &&
      response.request().method() === 'PATCH'
    );

    await saveMyChangesButton.click();

    const response = await responsePromise;

    expect(response.status()).toBe(200);

    const updatedProject = await response.json();

    expect(response.request().postDataJSON().version)
      .toBe(projectConflict.serverVersion);

    expect(updatedProject.version)
      .toBe(projectConflict.serverVersion + 1);

    expect(updatedProject.name)
      .toBe(projectConflict.secondName);

    await expect(secondProjectsPage.nameInput).not.toBeVisible();

    await secondProjectsPage.searchInput.fill(updatedProject.name);

    await expect(
      secondProjectsPage.getProjectHeading(updatedProject.name)
    ).toBeVisible();
  });
})
