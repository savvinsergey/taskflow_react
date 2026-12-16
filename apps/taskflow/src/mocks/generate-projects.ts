import type { Project } from '../entities/project';

export function generateProjects(count: number): Project[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `project-${index + 1}`,
    name: `Project ${index + 1}`,
    description: `Описание проекта №${index + 1}`,
    status: index % 5 === 0 ? 'archived' : 'active',
    tasksCount: index % 100,
    version: 1,
    createdAt: '2026-12-16T10:00:00.000Z',
    updatedAt: '2026-12-16T10:00:00.000Z',
  }));
}
