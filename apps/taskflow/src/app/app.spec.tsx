import '@testing-library/jest-dom/vitest';
import { ProjectsApp } from '@taskflow/projects';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { server } from '../mocks/server';
import { massArchiveProjects } from '../mocks/projects-db';
import { projects } from './projects.mock';

function renderProjectsApp() {
  const apiUrl = new URL('/api/', window.location.origin).href;
  return render(<ProjectsApp config={{ apiUrl }} />);
}

describe('ProjectsApp', () => {
  let resizeGrid: (width: number) => void;

  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class {
      constructor(private callback: ResizeObserverCallback) {}
      observe(element: Element) {
        if (element.classList.contains('projects-page__grid-content')) {
          resizeGrid = (width) => this.callback(
            [{ target: element, contentRect: new DOMRect(0, 0, width, 700) } as ResizeObserverEntry],
            this
          );
        }
      }
      unobserve = vi.fn();
      disconnect = vi.fn();
    });
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(700);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) {
      return this.classList.contains('projects-page__grid') ? 700 : 280;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const serverProject = {
    ...projects[0],
    name: 'Website redesign v2',
    description: 'Изменения другого пользователя',
    version: 2,
  };

  it('перегруппировывает карточки при изменении ширины сетки', async () => {
    const { container } = renderProjectsApp();
    await screen.findByRole('heading', { name: 'Website redesign' });
    const resize = resizeGrid;
    for (const [width, columns] of [[992, 3], [991, 2], [655, 1], [656, 2]]) {
      act(() => resize(width));
      const row = container.querySelector<HTMLElement>('.projects-page__grid-row');
      expect(row?.style.gridTemplateColumns).toContain('repeat(' + columns + ',');
      expect(row?.children).toHaveLength(Math.min(columns, 2));
    }
  });

  it('should render successfully', () => {
    const { baseElement } = renderProjectsApp();
    expect(baseElement).toBeTruthy();
  });

  it('в Shell оставляет одну шапку приложения и локальный переключатель темы', async () => {
    const user = userEvent.setup();
    const apiUrl = new URL('/api/', window.location.origin).href;
    const originalTheme = document.documentElement.dataset.theme;
    const saved = localStorage.getItem('taskflow-theme');
    try {
      localStorage.setItem('taskflow-theme', 'light');
      render(
        <main>
          <h1>TaskFlow</h1>
          <ProjectsApp mode="embedded" config={{ apiUrl }} />
        </main>
      );
      expect(screen.getAllByRole('main')).toHaveLength(1);
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getByRole('heading', { level: 2, name: 'Управление проектами' })).toBeVisible();
      const button = screen.getByRole('button', { name: 'Изменить тему' });
      await user.click(button);
      expect(button.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
      expect(document.documentElement.dataset.theme).toBe(originalTheme);
    } finally {
      if (saved === null) localStorage.removeItem('taskflow-theme');
      else localStorage.setItem('taskflow-theme', saved);
    }
  });

  it('отображает основной заголовок', () => {
    renderProjectsApp();

    expect(
      screen.getByRole('heading', { name: 'TaskFlow', level: 1 })
    ).toBeInTheDocument();
  });

  it('показывает только избранный проект', async () => {
    const user = userEvent.setup();

    renderProjectsApp();

    await screen.findByRole('heading', {
      name: 'Mobile application',
    });

    await user.click(
      screen.getByRole('checkbox', { name: 'Только избранные' }),
    );

    expect(
      screen.getByText('В избранном нет проектов с выбранным статусом')
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('checkbox', { name: 'Только избранные' }),
    );

    await user.click(
      screen.getByRole('button', {
        name: `Избранное: Mobile application`,
      })
    );

    expect(
      screen.getByRole('button', {
        name: `Избранное: Mobile application`,
      })
    ).toHaveAttribute('aria-pressed', 'true');

    await user.click(
      screen.getByRole('checkbox', { name: 'Только избранные' }),
    );

    expect(
      screen.getByRole('heading', { name: 'Mobile application' })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('heading', { name: 'Website redesign' })
    ).not.toBeInTheDocument();
  });

  it('обновляет счётчик при выборе и снятии выбора проектов', async () => {
    const user = userEvent.setup();

    renderProjectsApp();

    await screen.findByRole('heading', {
      name: 'Mobile application',
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Mobile application',
      })
    )

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Website redesign',
      })
    )

    expect(screen.getByText('Выбрано: 2')).toBeInTheDocument();

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Website redesign',
      })
    )

    expect(screen.getByText('Выбрано: 1')).toBeInTheDocument();
  });

  it('массово архивирует проекты', async () => {
    const user = userEvent.setup();

    renderProjectsApp();

    await screen.findByRole('heading', {
      name: 'Mobile application',
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Website redesign',
      })
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Архивировать выбранные',
      })
    );

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: 'Website redesign' })
      ).not.toBeInTheDocument();
    }, { timeout: 3000 });

    expect(
      screen.getByRole('heading', {name: 'Mobile application'})
    ).toBeInTheDocument();

    await waitFor(() =>
      expect(
        screen.getByText('Выбрано: 0')
      ).toBeInTheDocument(),
      { timeout: 3000 }
    );

    expect(
      screen.getByRole('button', { name: 'Архивировать выбранные' })
    ).toBeDisabled();
  });

  it('ошибка при загрузке списка проектов', async () => {
    server.use(
      http.get('/api/projects', () =>
        HttpResponse.json(
          { message: 'Сервис недоступен' },
          { status: 500 }
        )
      )
    );

    renderProjectsApp();

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'Повторить' })
    ).toBeEnabled();
  });

  it('повторно загружает проекты после ошибки', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('/api/projects', () =>
        HttpResponse.json(
          { message: 'Сервис недоступен' },
          { status: 500 }
        )
      )
    );

    renderProjectsApp();

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    server.use(
      http.get('/api/projects', () => HttpResponse.json(projects))
    );

    await user.click(
      screen.getByRole('button', { name: 'Повторить' })
    );

    expect(
      await screen.findByText('Mobile application')
    ).toBeInTheDocument();

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('возвращает проект и сохраняет выбор при ошибке архивирования', async () => {
    const user = userEvent.setup();

    let releaseResponse!: () => void;

    const responseGate = new Promise<void>((resolve) => {
      releaseResponse = resolve;
    });

    server.use(
      http.post('/api/projects/bulk-archive', async () => {
        await responseGate;

        return HttpResponse.json(
          { message: 'Не удалось архивировать проекты' },
          { status: 500 }
        );
      })
    );

    renderProjectsApp();

    await screen.findByRole('heading', {
      name: 'Website redesign',
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Website redesign',
      })
    );

    try {
      await user.click(
        screen.getByRole('button', {
          name: 'Архивировать выбранные',
        })
      );

      // Сервер ещё не ответил, но карточка уже исчезла.
      await waitFor(() => {
        expect(
          screen.queryByRole('heading', {
            name: 'Website redesign',
          })
        ).not.toBeInTheDocument();
      });

      expect(screen.getByText('Выбрано: 1')).toBeInTheDocument();
    } finally {
      // Освобождаем handler даже при падении проверки.
      releaseResponse();
    }

    expect(
      await screen.findByRole('heading', {
        name: 'Website redesign',
      })
    ).toBeInTheDocument();

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('Не удалось архивировать выбранные проекты');

    expect(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Website redesign',
      })
    ).toBeChecked();

    expect(
      screen.getByRole('button', { name: 'Архивировать выбранные' })
    ).toBeEnabled();
  });

  it('скрывает карточку до ответа сервера и показывает проект в архиве после сохранения', async () => {
    const user = userEvent.setup();

    let releaseResponse!: () => void;

    const responseGate = new Promise<void>((resolve) => {
      releaseResponse = resolve;
    });

    server.use(
      http.post('/api/projects/bulk-archive', async ({ request }) => {
        const { ids } = await request.json() as { ids: string[] };

        await responseGate;

        massArchiveProjects(ids);

        return new HttpResponse(null, { status: 204 });
      })
    );

    renderProjectsApp();

    await screen.findByRole('heading', {
      name: 'Website redesign',
    });

    await user.click(
      screen.getByRole('checkbox', {
        name: 'Выбрать проект: Website redesign',
      })
    );

    try {
      await user.click(
        screen.getByRole('button', {
          name: 'Архивировать выбранные',
        })
      );

      // Сервер ещё не ответил, но карточка уже исчезла.
      await waitFor(() => {
        expect(
          screen.queryByRole('heading', {
            name: 'Website redesign',
          })
        ).not.toBeInTheDocument();
      });

      expect(screen.getByText('Выбрано: 1')).toBeInTheDocument();
    } finally {
      // Освобождаем handler даже при падении проверки.
      releaseResponse();
    }

    expect(
      await screen.findByText('Выбрано: 0')
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText('Обновляем список…')).not.toBeInTheDocument();
    }, { timeout: 3000 });

    expect(
      screen.queryByRole('heading', { name: 'Website redesign' })
    ).not.toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Статус' }),
      'archived'
    );
    expect(
      await screen.findByRole('heading', { name: 'Website redesign' })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument();
  });

  it('показывает ошибку занятого названия и позволяет исправить его', async () => {
    const user = userEvent.setup();

    renderProjectsApp();

    await screen.findByRole('heading', {
      name: 'Website redesign',
    });

    await user.click(
      screen.getByRole('button', { name: 'Создать проект' })
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Название проекта' }),
      'Website redesign'
    );

    await user.click(
      screen.getByRole('button', { name: 'Создать' })
    );

    expect(
      await screen.findByText('Проект с таким названием уже существует')
    ).toBeInTheDocument();

    const nameInput = screen.getByRole('textbox', {
      name: 'Название проекта',
    });

    expect(nameInput).toHaveValue('Website redesign');
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');

    await waitFor(() => {
      expect(nameInput).toBeEnabled();
    });

    await user.clear(nameInput);
    await user.type(nameInput,'Refactoring');

    await user.click(
      screen.getByRole('button', { name: 'Создать' })
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Refactoring'
      }, { timeout: 3000 })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('textbox', { name: 'Название проекта' })
    ).not.toBeInTheDocument();
  });

  it('успех восстановления', async () => {
    const user = userEvent.setup();

    renderProjectsApp();

    await user.selectOptions(
      await screen.findByRole('combobox', { name: 'Статус' }),
      'archived'
    );

    await screen.findByRole('heading', {
      name: 'Legacy migration',
    });

    await user.click(
      screen.getByRole('button', {
        name: 'Восстановить',
      })
    );

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: 'Legacy migration' })
      ).not.toBeInTheDocument();
    }, { timeout: 3000 });

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Статус' }),
      'active'
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Legacy migration',
      })
    ).toBeInTheDocument();
  });

  it('ошибка восстановления', async () => {
    const user = userEvent.setup();

    server.use(
      http.patch('/api/projects/:id', () =>
        HttpResponse.json({ message: 'Сервис недоступен' }, { status: 500 })
      )
    );

    renderProjectsApp();

    await user.selectOptions(
      await screen.findByRole('combobox', { name: 'Статус' }),
      'archived'
    );

    expect(
      await screen.findByRole('heading', { name: 'Legacy migration' })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Восстановить' })
    );

    expect(
      screen.getByRole('heading', { name: 'Legacy migration' })
    ).toBeInTheDocument();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Не удалось восстановить проект. Попробуйте ещё раз.');
  });

  describe('конфликт версий проекта', () => {
    const draft = { name: 'My local changes', description: 'Мой текст' };
    const button = (name: string) => screen.getByRole('button', { name });
    const overwrite = 'Сохранить мои изменения';
    const accept = 'Загрузить актуальные данные';

    async function openConflict() {
      const user = userEvent.setup();
      const patches: unknown[] = [];
      let current = projects[0];

      server.use(
        http.get('/api/projects', () => HttpResponse.json([current])),
        http.patch<{ id: string }, typeof draft & { version: number }>(
          '/api/projects/:id',
          async ({ request, params }) => {
            const body = await request.json();
            patches.push(body);
            if (params.id !== current.id) return new HttpResponse(null, { status: 404 });

            if (body.version !== current.version) {
              return HttpResponse.json({
                code: 'PROJECT_VERSION_CONFLICT',
                message: 'Проект был изменён другим пользователем',
                currentProject: current,
              }, { status: 409 });
            }

            current = { ...current, ...body, version: current.version + 1 };
            return HttpResponse.json(current);
          }
        )
      );

      renderProjectsApp();
      const heading = await screen.findByRole('heading', { name: current.name });
      const card = heading.closest('article');
      if (!card) throw new Error('Карточка проекта не найдена');
      await user.click(within(card).getByRole('button', { name: 'Редактировать' }));

      const name = screen.getByRole('textbox', { name: 'Название проекта' });
      const description = screen.getByRole('textbox', { name: 'Описание' });
      await user.clear(name);
      await user.type(name, draft.name);
      await user.clear(description);
      await user.type(description, draft.description);

      // Другой пользователь сохранил проект, пока форма была открыта.
      current = serverProject;
      await user.click(button('Сохранить'));
      expect(await screen.findByRole('alert')).toHaveTextContent('Обнаружены изменения');
      await waitFor(() => expect(button(accept)).toBeEnabled());
      expect(patches).toEqual([{ ...draft, version: 1 }]);

      return {
        user, name, description, patches,
        updateOnServer(next: typeof current) {
          current = next;
        },
      };
    }

    it('сохраняет пользовательский ввод при конфликте версий', async () => {
      const { name, description } = await openConflict();
      expect(name).toHaveValue(draft.name);
      expect(description).toHaveValue(draft.description);
      expect(screen.getByText(serverProject.name)).toBeVisible();
      expect(screen.getByText(serverProject.description)).toBeVisible();
      expect(button('Сохранить')).toBeDisabled();
      expect(button(overwrite)).toBeEnabled();
    });

    it('принимает серверные поля без PATCH и сохраняет следующую правку с версией 2', async () => {
      const { user, name, description, patches } = await openConflict();
      await user.click(button(accept));
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(name).toHaveValue(serverProject.name);
      expect(description).toHaveValue(serverProject.description);
      expect(patches).toHaveLength(1);

      await user.type(name, ' new');
      await user.click(button('Сохранить'));
      const nextName = serverProject.name + ' new';
      expect(await screen.findByRole('heading', { name: nextName })).toBeVisible();
      expect(patches).toHaveLength(2);
      expect(patches[1]).toEqual({
        name: nextName, description: serverProject.description, version: 2,
      });
    });

    it('по подтверждению отправляет локальные поля с серверной версией', async () => {
      const { user, patches } = await openConflict();
      await user.click(button(overwrite));
      expect(await screen.findByRole('heading', { name: draft.name })).toBeVisible();
      expect(patches).toHaveLength(2);
      expect(patches[1]).toEqual({ ...draft, version: 2 });
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(screen.queryByRole('textbox', { name: 'Название проекта' })).not.toBeInTheDocument();
    });

    it('после повторного конфликта сохраняет ввод и ждёт подтверждения версии 3', async () => {
      const { user, name, description, patches, updateOnServer } = await openConflict();
      const next = { ...serverProject, name: 'Website redesign v3', version: 3 };
      updateOnServer(next);
      await user.click(button(overwrite));
      expect(await screen.findByText(next.name)).toBeVisible();
      expect(screen.getByText('v3')).toBeVisible();
      expect(name).toHaveValue(draft.name);
      expect(description).toHaveValue(draft.description);
      await waitFor(() => expect(button(overwrite)).toBeEnabled());
      expect(patches).toHaveLength(2);
      expect(patches[1]).toEqual({ ...draft, version: 2 });

      await user.click(button(overwrite));
      expect(await screen.findByRole('heading', { name: draft.name })).toBeVisible();
      expect(patches).toHaveLength(3);
      expect(patches[2]).toEqual({ ...draft, version: 3 });
    });
  });
});
