import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../FormField';
import { Textarea } from './textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { placeholder: 'Опишите задачу', rows: 4, disabled: false },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: args => <Textarea aria-label="Описание" {...args} />,
};

export const WithFormField: Story = {
  render: args => (
    <FormField label="Описание" hint="Можно использовать несколько строк">
      {props => <Textarea {...args} {...props} />}
    </FormField>
  ),
};
