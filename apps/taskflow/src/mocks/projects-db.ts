import type { Project } from '../entities/project';
import { projects as initialProjects } from '../app/projects.mock';

let projects: Project[] = structuredClone(initialProjects);

export type ProjectChanges = Partial<
  Pick<Project, 'name' | 'description' | 'status'>
>;

export function getProjectsSnapshot(): Project[] {
  return structuredClone(projects);
}

export function resetProjectsDb(): void {
  projects = structuredClone(initialProjects);
}

export function createProject(name: Project['name'], description: Project['description']): Project {
  const now = new Date().toISOString();
  const project: Project = {
    id: crypto.randomUUID(),
    name: name.trim(),
    description: description.trim(),
    status: 'active',
    tasksCount: 0,
    version: 1,
    createdAt: now,
    updatedAt: now,
  };

  projects = [...projects, project];

  return structuredClone(project);
}

export function updateProject(id: Project['id'], changes: ProjectChanges): Project | undefined {
  const current = projects.find((project) => project.id === id);

  if (!current) return undefined;

  const updated: Project = {
    ...current,
    ...changes,
    version: current.version + 1,
    updatedAt: new Date().toISOString(),
  };

  projects = projects.map((project) =>
    project.id === id ? updated : project
  );

  return structuredClone(updated);
}

export function deleteProject(id: string): boolean {
  const exist = projects.some(project => project.id !== id);

  if (!exist) return false;

  projects = projects.filter(project => project.id !== id);

  return true;
}

export function massArchiveProjects(ids: Project['id'][]): void {
  const selectedIds = new Set(ids);
  projects = projects.map(project => selectedIds.has(project.id)
    ? {...project, status: 'archived' }
    : project
  );
}


