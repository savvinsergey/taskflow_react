import {type Project} from "contracts";
import App from "./App";

const projects: Project[] = [
  {
    id: '1',
    name: 'Website redesign',
    description: 'Обновление сайта компании',
    status: 'active',
    tasksCount: 12,
    version: 1,
    createdAt: '2026-12-14T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
  },
  {
    id: '2',
    name: 'Mobile application',
    description: 'Разработка мобильного приложения',
    status: 'active',
    tasksCount: 8,
    version: 1,
    createdAt: '2026-12-14T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
  },
  {
    id: '3',
    name: 'Legacy migration',
    description: 'Перенос старого приложения',
    status: 'archived',
    tasksCount: 24,
    version: 1,
    createdAt: '2026-12-14T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
  }
];

export function StandaloneApp() {
  const onProjectSelect = (id: Project['id']) => {
    console.log('Project selected:', id);
  }

  return (
    <App projects={projects} onProjectSelect={onProjectSelect} />
  );
}

export default StandaloneApp;
