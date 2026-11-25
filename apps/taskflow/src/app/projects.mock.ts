import { Project } from './project';

export const projects: Project[] = [
  {
    id: '1',
    name: 'Website redesign',
    description: 'Обновление сайта компании',
    status: 'active',
    tasksCount: 12
  },
  {
    id: '2',
    name: 'Mobile application',
    description: 'Разработка мобильного приложения',
    status: 'active',
    tasksCount: 8
  },
  {
    id: '3',
    name: 'Legacy migration',
    description: 'Перенос старого приложения',
    status: 'archived',
    tasksCount: 24
  }
];
