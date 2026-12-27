import type { Preview } from '@storybook/react-vite';
import '@taskflow/ui/styles.css';

export default {
  parameters: { layout: 'fullscreen' },
  globalTypes: {
    theme: {
      description: 'Тема TaskFlow',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Светлая' },
          { value: 'dark', title: 'Тёмная' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => (
      <div data-theme={context.globals.theme} style={{
        minHeight: '100vh', boxSizing: 'border-box', padding: 16,
        fontFamily: 'system-ui, sans-serif',
        color: 'var(--tf-color-text-primary)',
        background: 'var(--tf-color-background)',
      }}>
        <Story />
      </div>
    ),
  ],
} satisfies Preview;
