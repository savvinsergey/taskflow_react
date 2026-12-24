import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Project } from 'contracts';
import { http, HttpResponse } from 'msw';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, onTestFinished, vi, beforeEach } from 'vitest';
import { server } from '../mocks/server';
import { routes } from './routes';
import type { CurrentUser } from 'contracts';

vi.mock('../mf', () => ({
  lazyProvider: vi.fn(() => {
    return function MockRemote() {
      return <div data-testid="mock-remote" />;
    };
  }),
}));

const currentUser: CurrentUser = {
  id: '11111111-1111-4111-8111-111111111111',
  name: 'Sergey',
  email: 'demo@taskflow.dev',
};

const authEndpoint = 'http://localhost:3001/api/auth';

const project: Project = {
  id: '7c25cda3-81ef-41dc-b586-152356456718',
  name: 'Website redesign',
  description: 'Обновление сайта компании',
  status: 'active',
  tasksCount: 12,
  version: 1,
  createdAt: '2026-12-14T09:00:00.000Z',
  updatedAt: '2026-12-14T09:00:00.000Z',
};

const path = `/projects/${project.id}`;
const endpoint = `http://localhost:3001/api${path}`;
const retry = { name: 'Попробовать снова' };

function renderRouter(initialPath: string = path) {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialPath],
  });

  onTestFinished(() => router.dispose());

  render(<RouterProvider router={router} />);

  return router;
}

describe('Страница проекта', () => {
  beforeEach(() => {
    server.use(
      http.get(`${authEndpoint}/me`, () =>
        HttpResponse.json(currentUser)
      )
    );
  });

  it('при 404 сохраняет навигацию и скрывает повтор запроса', async () => {
    server.use(http.get(endpoint, () => new HttpResponse(null, { status: 404 })));
    renderRouter();

    expect(await screen.findByRole('alert')).toHaveTextContent('Проект не найден');
    expect(screen.getByRole('navigation', { name: 'Основная навигация' })).toBeVisible();
    expect(screen.queryByRole('button', retry)).not.toBeInTheDocument();
  });

  it('загружает проект по прямой ссылке', async () => {
    server.use(http.get(endpoint, () => HttpResponse.json(project)));
    renderRouter();

    expect(await screen.findByRole('heading', { name: project.name })).toBeVisible();
    expect(screen.getByText(project.description)).toBeVisible();
    expect(screen.getByText('Количество задач: 12')).toBeVisible();
  });

  it('после ошибки 500 открывает проект по повторному запросу', async () => {
    const user = userEvent.setup();
    server.use(http.get(endpoint, () => new HttpResponse(null, { status: 500 })));
    renderRouter();

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить проект');
    server.use(http.get(endpoint, () => HttpResponse.json(project)));
    await user.click(screen.getByRole('button', retry));

    expect(await screen.findByRole('heading', { name: project.name })).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('сохраняет данные во время обновления и не меняет URL', async () => {
    const user = userEvent.setup();
    server.use(http.get(endpoint, () => HttpResponse.json(project)));
    const router = renderRouter();
    const heading = await screen.findByRole('heading', { name: project.name });
    const updated = { ...project, name: 'Новый сайт', version: 2 };
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    server.use(http.get(endpoint, async () => {
      await gate;
      return HttpResponse.json(updated);
    }));

    try {
      await user.click(screen.getByRole('button', { name: 'Обновить' }));
      expect(await screen.findByRole('button', { name: /Обновляем данные/ })).toBeDisabled();
      expect(heading).toBeVisible();
    } finally {
      release();
    }

    expect(await screen.findByRole('heading', { name: updated.name })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Обновить' })).toBeEnabled();
    expect(router.state.location.pathname).toBe(path);
  });
});

describe('Авторизация', () => {
  it('перенаправляет на login с сохранением returnTo', async () => {
    server.use(
      http.get(`${authEndpoint}/me`, () =>
        new HttpResponse(null, { status: 401 })
      )
    );

    const router = renderRouter('/projects');

    expect(
      await screen.findByRole('heading', {
        name: 'Вход в систему',
      })
    ).toBeVisible();

    expect(router.state.location.pathname).toBe('/login');

    const params = new URLSearchParams(
      router.state.location.search
    );

    expect(params.get('returnTo')).toBe('/projects');
  });

  it('был введен неверный пароль', async () => {
    const user = userEvent.setup();

    server.use(
      http.post(`${authEndpoint}/login`, () =>
        new HttpResponse(null, { status: 401 })
      )
    );

    const router = renderRouter('/login');

    expect(
      await screen.findByRole('heading', {
        name: 'Вход в систему',
      })
    ).toBeVisible();

    await user.type(
      screen.getByLabelText('Email'),
      'Ivan@gmail.com'
    );

    await user.type(
      screen.getByLabelText('Пароль'),
      'test-password'
    );

    await user.click(
      screen.getByRole('button', { name: 'Войти' })
    )

    expect(
      await screen.findByText('Неверный email или пароль')
    ).toBeInTheDocument();

    expect(router.state.location.pathname).toBe('/login');
  });

  it('после входа возвращает пользователя на исходный URL с фильтрами', async () => {
    const user = userEvent.setup();
    let isAuthenticated = false;

    server.use(
      http.get(`${authEndpoint}/me`, () =>
        isAuthenticated
          ? HttpResponse.json(currentUser)
          : new HttpResponse(null, { status: 401 })
      ),
      http.post(`${authEndpoint}/login`, () => {
        isAuthenticated = true;
        return new HttpResponse(null, { status: 204 });
      })
    );

    const router = renderRouter('/projects?status=active');
    await screen.findByRole('heading', { name: 'Вход в систему' });
    expect(router.state.location.pathname).toBe('/login');

    await user.type(screen.getByLabelText('Email'), currentUser.email);
    await user.type(screen.getByLabelText('Пароль'), 'test-password');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText(currentUser.name)).toBeVisible();
    expect(router.state.location.pathname).toBe('/projects');
    expect(router.state.location.search).toBe('?status=active');
  });

  it('после выхода скрывает данные пользователя и открывает форму входа', async () => {
    const user = userEvent.setup();
    const logout = vi.fn(() => new HttpResponse(null, { status: 204 }));
    server.use(
      http.get(`${authEndpoint}/me`, () => HttpResponse.json(currentUser)),
      http.post(`${authEndpoint}/logout`, logout)
    );

    const router = renderRouter('/projects');
    expect(await screen.findByText(currentUser.name)).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Выйти' }));

    expect(await screen.findByRole('heading', { name: 'Вход в систему' })).toBeVisible();
    expect(logout).toHaveBeenCalledTimes(1);
    expect(router.state.location.pathname).toBe('/login');
    expect(screen.queryByText(currentUser.name)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Выйти' })).not.toBeInTheDocument();
  });

  it('при ошибке выхода сохраняет страницу и позволяет повторить попытку', async () => {
    const user = userEvent.setup();
    server.use(
      http.get(`${authEndpoint}/me`, () => HttpResponse.json(currentUser)),
      http.post(`${authEndpoint}/logout`, () => new HttpResponse(null, { status: 500 }))
    );

    const router = renderRouter('/projects');
    await user.click(await screen.findByRole('button', { name: 'Выйти' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось завершить сессию');
    expect(router.state.location.pathname).toBe('/projects');
    expect(screen.getByText(currentUser.name)).toBeVisible();
    expect(screen.getByRole('button', { name: 'Выйти' })).toBeEnabled();

    server.use(
      http.post(`${authEndpoint}/logout`, () => new HttpResponse(null, { status: 204 }))
    );
    await user.click(screen.getByRole('button', { name: 'Выйти' }));
    expect(await screen.findByRole('heading', { name: 'Вход в систему' })).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
