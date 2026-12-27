import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { useForm } from 'react-hook-form';
import { Button } from '../Button';
import { FormField, type FormFieldProps } from '../FormField';
import { Input, type InputProps } from './input';

type StoryArgs = InputProps & Pick<FormFieldProps, 'label' | 'hint' | 'error'>;

function LabeledInput({
  label, hint, error, required, id,
  'aria-describedby': describedBy, 'aria-invalid': invalid, ...props
}: StoryArgs) {
  return (
    <FormField
      label={label} id={id} required={required} hint={hint} error={error}
      aria-describedby={describedBy} aria-invalid={invalid}
    >
      {(fieldProps) => <Input {...props} {...fieldProps} />}
    </FormField>
  );
}

const meta = {
  title: 'Components/Input',
  component: Input,
  render: args => <LabeledInput {...args} />,
  args: {
    label: "Тестовый ввод",
    placeholder: "Введите значение",
    disabled: false,
    required: false,
  },
  argTypes: {
    label: {
      control: 'text' ,
    },
    placeholder: {
      control: 'text' ,
    },
    hint: {
      control: 'text',
    },
    error: {
      control: 'text'
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    }
  }
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Название проекта',
    defaultValue: 'TaskFlow',
  },
};

export const Playground: Story = {};

export const Standalone: Story = {
  name: 'Поиск без FormField',
  parameters: { controls: { disable: true } },
  render: () => <Input type="search" aria-label="Поиск проектов" placeholder="Найти проект" />,
};

export const WithHint: Story = {
  name: 'С подсказкой',
  args: {
    label: "Название проекта",
    hint: 'Название должно содержать от 3 до 100 символов',
  },
};

export const WithError: Story = {
  name: 'С ошибкой',
  args: {
    label: "Название проекта",
    defaultValue: "AB",
    error: 'Минимальная длина названия — 3 символа',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Название проекта',
    });
    const error = canvas.getByRole('alert');

    await expect(input).toBeInTheDocument();
    await expect(input).toHaveValue('AB');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(error).toBeVisible();
    await expect(input).toHaveAccessibleDescription(
      'Минимальная длина названия — 3 символа'
    );
  },
};

export const WithRequired: Story = {
  name: 'Обязательное поле',
  args: {
    label: "Название проекта",
    placeholder: 'Введите название',
    required: true
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Название проекта',
    });

    await expect(input).toBeRequired();
    await expect(input).toHaveValue('');
    await expect(input).toBeInvalid();

    await userEvent.type(input, 'TaskFlow');

    await expect(input).toHaveValue('TaskFlow');
    await expect(input).toBeValid();
  },
};

export const WithDisabled: Story = {
  name: 'Отключенное поле',
  args: {
    label: "Название проекта",
    placeholder: 'Введите название',
    defaultValue: 'TaskFlow',
    disabled: true
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Название проекта',
    });

    await expect(input).toBeDisabled();

    await userEvent.type(input, 'New value');

    await expect(input).toHaveValue('TaskFlow');
    await expect(input).not.toHaveFocus();
  },
};

export const WithReadonly: Story = {
  name: 'Поле только на чтение',
  args: {
    label: "Название проекта",
    name: 'projectName',
    defaultValue: 'TaskFlow',
    readOnly: true
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Название проекта',
    });

    const form = canvas.getByRole<HTMLFormElement>('form', {
      name: 'Форма проекта',
    });

    await userEvent.click(input);
    await expect(input).toHaveFocus();

    await userEvent.type(input, 'New value');

    await expect(input).toHaveValue('TaskFlow');

    const formData = new FormData(form);

    await expect(formData.get('projectName')).toBe('TaskFlow');
  },
  render: args => (
    <form aria-label="Форма проекта">
      <LabeledInput {...args} />
    </form>
  ),
};

interface FormValues {
  name: string;
}

function InputFormExample() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { name: '' } });

  async function onSubmit(values: FormValues) {
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    console.log('Проект сохранён', values);
  }

  return (
    <form
      aria-label="Форма проекта"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: 'grid', gap: 'var(--tf-space-4)', maxWidth: 440 }}
    >
      <FormField label="Название проекта" required error={errors.name?.message}>
        {(fieldProps) => (
          <Input
            {...register('name', {
              required: 'Введите название проекта',
              minLength: {
                value: 3,
                message: 'Минимальная длина названия — 3 символа',
              },
            })}
            {...fieldProps}
            placeholder="Введите название проекта"
            readOnly={isSubmitting}
          />
        )}
      </FormField>
      <div style={{ display: 'flex', gap: 'var(--tf-space-2)', flexWrap: 'wrap' }}>
        <Button type="submit"
               loading={isSubmitting}>
          Сохранить
        </Button>
        <Button type="button" variant="secondary"
               disabled={isSubmitting}
               onClick={() => reset()}>
          Сбросить
        </Button>
      </div>
    </form>
  );
}

export const WithReactHookForm: Story = {
  name: 'React Hook Form',
  parameters: {
    controls: { disable: true }
  },
  render: () => <InputFormExample />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Название проекта' });
    const submit = canvas.getByRole('button', { name: 'Сохранить' });
    const reset = canvas.getByRole('button', { name: 'Сбросить' });

    await userEvent.click(submit);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Введите название проекта');
    await expect(input).toHaveFocus();

    await userEvent.type(input, 'AB');
    await expect(await canvas.findByText('Минимальная длина названия — 3 символа')).toBeVisible();
    await userEvent.clear(input);
    await userEvent.type(input, 'TaskFlow');
    await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

    await userEvent.click(submit);
    await expect(submit).toHaveAttribute('aria-busy', 'true');
    await expect(submit).toBeDisabled();
    await expect(reset).toBeDisabled();
    await waitFor(() => expect(submit).toBeEnabled(), { timeout: 3000 });
    await expect(submit).toHaveAttribute('aria-busy', 'false');
    await expect(input).toHaveValue('TaskFlow');

    await userEvent.click(reset);
    await expect(input).toHaveValue('');
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
};
