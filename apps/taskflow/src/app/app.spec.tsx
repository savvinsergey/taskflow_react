import '@testing-library/jest-dom/vitest';
import {act, render, screen, waitFor} from '@testing-library/react';
import { beforeEach, afterEach, expect, it, vi } from 'vitest';
import App from './app';
import userEvent from "@testing-library/user-event";
import {makeStore} from "./store/store";
import {Provider} from "react-redux";
import {server} from "../mocks/server";
import {http, HttpResponse} from "msw/http";
import {projects} from "./projects.mock";
import {massArchiveProjects} from "../mocks/projects-db";
import { projectsApi } from '../entities/project';

describe('App', () => {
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

  it('перегруппировывает карточки при изменении ширины сетки', async () => {
    const { container } = render(<Provider store={makeStore()}><App /></Provider>);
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
    const { baseElement } = render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );
    expect(baseElement).toBeTruthy();
  });

  it('отображает основной заголовок', () => {
    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

    expect(
      screen.getByRole('heading', { name: 'TaskFlow', level: 1 })
    ).toBeInTheDocument();
  });

  it('показывает только избранный проект', async () => {
    const user = userEvent.setup();

    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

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

    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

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

    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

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

    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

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

    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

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

    render(
      <Provider store={makeStore()}>
        <App />
      </Provider>
    );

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

  it('карточка исчезает при успешном архивировании', async () => {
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

    const store = makeStore();

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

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

    await waitFor(
      () => {
        const query = projectsApi.endpoints.getProjects.select({
          search: '',
        })(store.getState());

        expect(query.status).toBe('fulfilled');
        expect(
          query.data?.find((project) => project.name === 'Website redesign')
            ?.status
        ).toBe('archived');
      },
      { timeout: 3000 }
    );

    expect(
      screen.queryByRole('heading', {
        name: 'Website redesign',
      })
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument();
  });

  it('показывает ошибку занятого названия и позволяет исправить его', async () => {
    const user = userEvent.setup();
    const store = makeStore();

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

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
    const store = makeStore();

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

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
    const store = makeStore();

    server.use(
      http.patch('/api/projects/:id', () =>
        HttpResponse.json({ message: 'Сервис недоступен' }, { status: 500 })
      )
    );

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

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
});
