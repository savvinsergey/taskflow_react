import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ProjectForm } from './project-form';

describe('ProjectForm', () => {
  it('не отправляет форму с названием из пробелов', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <ProjectForm
        isSubmitting={false}
        conflictProject={null}
        onAcceptServerVersion={vi.fn()}
        saveError={null}
        submitLabel="Создать"
        onSubmit={onSubmit}
        onCancel={vi.fn()}
      />
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Название проекта' }),
      '   '
    );

    await user.click(
      screen.getByRole('button', { name: 'Создать' })
    );

    expect(
      screen.getByText('Введите название проекта')
    ).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('отправляет форму без пробелов по краям в названии и описании', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue({ success: true });

    render(
      <ProjectForm
        isSubmitting={false}
        conflictProject={null}
        saveError={null}
        submitLabel="Создать"
        onSubmit={onSubmit}
        onCancel={vi.fn()}
        onAcceptServerVersion={vi.fn()}
      />
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Название проекта' }),
      ' Новый сайт '
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Описание' }),
      ' Обновление интерфейса '
    );

    await user.click(
      screen.getByRole('button', { name: 'Создать' })
    );

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Новый сайт',
      description: 'Обновление интерфейса',
    },
      'default'
    );

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
