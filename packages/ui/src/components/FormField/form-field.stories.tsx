import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../Input';
import { FormField } from './form-field';

const meta = {
  title: 'Components/FormField',
  component: FormField,
  args: {
    label: 'Название проекта',
    required: true,
    hint: 'От 3 до 100 символов',
    children: props => <Input {...props} />,
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = {
  args: { error: 'Введите название проекта' },
};
