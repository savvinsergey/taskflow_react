import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonSize, type ButtonVariant } from './button';

const variants: ButtonVariant[] = ['primary', 'secondary', 'danger'];
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Сохранить', variant: 'primary', size: 'md',
    disabled: false, loading: false,
  },
  argTypes: {
    variant: { control: 'radio', options: variants },
    size: { control: 'radio', options: sizes },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const BothThemes: Story = {
  name: 'Обе темы',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))' }}>
      {(['light', 'dark'] as const).map(theme => (
        <section key={theme} data-theme={theme} style={{
          padding: 16, borderRadius: 'var(--tf-radius-lg)',
          color: 'var(--tf-color-text-primary)', background: 'var(--tf-color-surface)',
        }}>
          <h2 style={{ margin: 0 }}>{theme === 'light' ? 'Светлая' : 'Тёмная'}</h2>
          {variants.map(variant => (
            <div key={variant}>
              <h3>{variant}</h3>
              {sizes.map(size => (
                <div key={size} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
                  <code style={{ width: 24 }}>{size}</code>
                  <Button variant={variant} size={size}>Готово</Button>
                  <Button variant={variant} size={size} disabled>Недоступно</Button>
                  <Button variant={variant} size={size} loading>Загрузка</Button>
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  ),
};
