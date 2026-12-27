import '@testing-library/jest-dom/vitest';
import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FormField, Input, Textarea } from '../../index';

it('передаёт ref и нативные атрибуты без обёртки FormField', () => {
  const input = createRef<HTMLInputElement>();
  const textarea = createRef<HTMLTextAreaElement>();
  render(
    <>
      <Input type="search" aria-label="Поиск" ref={input} className="search" />
      <Textarea aria-label="Заметка" ref={textarea} />
    </>
  );
  expect(input.current).toBe(screen.getByRole('searchbox'));
  expect(input.current).toHaveClass('search');
  expect(textarea.current).toBe(screen.getByLabelText('Заметка'));
  expect(textarea.current).toHaveAttribute('rows', '4');
});

it('связывает поля с подписями, подсказкой и ошибкой без коллизий ID', () => {
  render(
    <>
      <span id="extra">Справка</span>
      <FormField label="Название" required aria-describedby="extra" hint="Подсказка" error="Ошибка">
        {props => <Input {...props} />}
      </FormField>
      <FormField label="Описание" aria-invalid="grammar">
        {props => <Textarea {...props} rows={6} />}
      </FormField>
    </>
  );
  const name = screen.getByRole('textbox', { name: 'Название' });
  const description = screen.getByRole('textbox', { name: 'Описание' });
  expect(name.id).toBeTruthy();
  expect(description.id).not.toBe(name.id);
  expect(name).toBeRequired();
  expect(name).toHaveAttribute('aria-invalid', 'true');
  expect(name).toHaveAccessibleDescription('Справка Подсказка Ошибка');
  expect(description).toHaveAttribute('aria-invalid', 'grammar');
  expect(description).toHaveAttribute('rows', '6');
});
