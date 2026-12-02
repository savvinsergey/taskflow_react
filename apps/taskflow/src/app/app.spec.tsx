import '@testing-library/jest-dom/vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import App from './app';
import userEvent from "@testing-library/user-event";
import {makeStore} from "./store/store";
import {Provider} from "react-redux";

afterEach(cleanup);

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
});
