import '@testing-library/jest-dom/vitest';
import {render, screen, waitFor} from '@testing-library/react';
import { expect, it } from 'vitest';
import App from './app';
import userEvent from "@testing-library/user-event";
import {makeStore} from "./store/store";
import {Provider} from "react-redux";
import {server} from "../mocks/server";
import {http, HttpResponse} from "msw/http";
import {projects} from "./projects.mock";
import {ProjectsQueryPreview} from "./ProjectsQueryPreview/projects-query-preview";

describe('App', () => {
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
      screen.getByText('В избранном пока нет активных проектов')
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

    expect(
      screen.getByText('Выбрано: 0')
    ).toBeInTheDocument();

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

  it('успешная загрузка', async () => {
    server.use(
      http.get('/api/projects',() =>
        HttpResponse.json(projects)
      )
    );

    render(
      <Provider store={makeStore()}>
        <ProjectsQueryPreview />
      </Provider>
    );

    expect(
      await screen.findByText('Mobile application')
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Website redesign')
    ).toBeInTheDocument();
  });

  it('ошибка с повтором', async () => {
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
        <ProjectsQueryPreview />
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
});
