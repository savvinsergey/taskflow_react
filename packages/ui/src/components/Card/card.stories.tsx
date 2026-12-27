import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Card, CardContent, CardFooter, CardHeader } from './card';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: { style: { maxWidth: 460 } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

function ProjectCard(props: React.ComponentProps<typeof Card>) {
  return (
    <Card {...props}>
      <CardHeader>
        <h3 style={{ margin: 0, font: 'inherit' }}>Редизайн сайта</h3>
        <span style={{
          padding: 'var(--tf-space-1) var(--tf-space-2)',
          background: 'var(--tf-color-primary)',
          color: 'var(--tf-color-text-inverse)',
          borderRadius: 'var(--tf-radius-full)', fontSize: 12,
        }}>В работе</span>
      </CardHeader>
      <CardContent>
        Обновить навигацию и подготовить мобильную версию каталога.
        <div style={{ marginTop: 16, fontSize: 14 }}>Выполнено 8 из 12 задач</div>
        <progress aria-label="Выполнено задач" value={8} max={12}
          style={{ width: '100%', accentColor: 'var(--tf-color-primary)' }} />
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Изменить</Button>
        <Button>Открыть</Button>
      </CardFooter>
    </Card>
  );
}

export const Complete: Story = {
  name: 'Проект',
  render: args => <ProjectCard {...args} />,
};

export const ContentOnly: Story = {
  name: 'Только содержимое',
  render: args => <Card {...args}><CardContent>Задач на сегодня нет.</CardContent></Card>,
};

export const WithoutFooter: Story = {
  name: 'Без подвала',
  render: args => (
    <Card {...args}>
      <CardHeader>Отчёт за неделю</CardHeader>
      <CardContent>Команда закрыла 14 задач. Ещё 3 ожидают проверки.</CardContent>
    </Card>
  ),
};

export const WithoutHeader: Story = {
  name: 'Без шапки',
  render: args => (
    <Card {...args}>
      <CardContent>Новый участник запросил доступ к проекту.</CardContent>
      <CardFooter><Button size="sm">Проверить запрос</Button></CardFooter>
    </Card>
  ),
};

export const BothThemes: Story = {
  name: 'Обе темы',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))' }}>
      {(['light', 'dark'] as const).map(theme => (
        <section key={theme} data-theme={theme} style={{
          padding: 'var(--tf-space-4)', background: 'var(--tf-color-background)',
          color: 'var(--tf-color-text-primary)',
        }}>
          <h2 style={{ margin: '0 0 16px', fontSize: 16 }}>
            {theme === 'light' ? 'Светлая' : 'Тёмная'}
          </h2>
          <ProjectCard />
        </section>
      ))}
    </div>
  ),
};
