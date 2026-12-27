import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, type BadgeSize, type BadgeVariant } from './badge';

const variants: BadgeVariant[] = ['neutral', 'success', 'warning', 'danger', 'info'];
const sizes: BadgeSize[] = ['sm', 'md'];

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: {
    children: 'Badge',
    dot: false
  },
  argTypes: {
    variant: { control: 'radio', options: variants },
    size: { control: 'radio', options: sizes },
    children: { control: 'text' },
    dot: { control: 'boolean' },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const BothThemes: Story = {
  name: 'Обе темы',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{
      display: 'grid',
      gap: 16,
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))'
    }}>
      {(['light', 'dark'] as const).map(theme => (
        <section key={theme} data-theme={theme} style={{
          padding: 16,
          borderRadius: 'var(--tf-radius-lg)',
          color: 'var(--tf-color-text-primary)',
          background: 'var(--tf-color-surface)',
        }}>
          <h2 style={{ margin: 0 }}>{theme === 'light' ? 'Светлая' : 'Тёмная'}</h2>
          {variants.map(variant => (
            <div key={variant}>
              <h3>{variant}</h3>
              {sizes.map(size => (
                <div key={size}
                     style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
                  <code style={{ width: 24 }}>{size}</code>
                  <Badge variant={variant} size={size}>Badge</Badge>
                  <Badge variant={variant} size={size} dot>Badge</Badge>
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  ),
};

