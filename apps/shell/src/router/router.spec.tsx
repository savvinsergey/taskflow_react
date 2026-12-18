import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Project } from 'contracts';
import { http, HttpResponse } from 'msw';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { server } from '../mocks/server';
import { routes } from './routes';

// Rspack registers the remote in the browser. These tests only visit project routes.
vi.mock('../mf', () => ({ lazyProvider: vi.fn() }));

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

function renderProject() {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  onTestFinished(() => router.dispose());
  render(<RouterProvider router={router} />);
  return router;
}

describe('Страница проекта', () => {
  it('при 404 сохраняет навигацию и скрывает повтор запроса', async () => {
    server.use(http.get(endpoint, () => new HttpResponse(null, { status: 404 })));
    renderProject();

    expect(await screen.findByRole('alert')).toHaveTextContent('Проект не найден');
    expect(screen.getByRole('navigation', { name: 'Основная навигация' })).toBeVisible();
    expect(screen.queryByRole('button', retry)).not.toBeInTheDocument();
  });

  it('загружает проект по прямой ссылке', async () => {
    server.use(http.get(endpoint, () => HttpResponse.json(project)));
    renderProject();

    expect(await screen.findByRole('heading', { name: project.name })).toBeVisible();
    expect(screen.getByText(project.description)).toBeVisible();
    expect(screen.getByText('Количество задач: 12')).toBeVisible();
  });

  it('после ошибки 500 открывает проект по повторному запросу', async () => {
    const user = userEvent.setup();
    server.use(http.get(endpoint, () => new HttpResponse(null, { status: 500 })));
    renderProject();

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить проект');
    server.use(http.get(endpoint, () => HttpResponse.json(project)));
    await user.click(screen.getByRole('button', retry));

    expect(await screen.findByRole('heading', { name: project.name })).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('сохраняет данные во время обновления и не меняет URL', async () => {
    const user = userEvent.setup();
    server.use(http.get(endpoint, () => HttpResponse.json(project)));
    const router = renderProject();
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
