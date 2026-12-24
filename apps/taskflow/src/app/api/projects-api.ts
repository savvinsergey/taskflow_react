import type { Project } from '../../../../../packages/projects/src/entities/project';

export type LoadingStatus = 'idle' | 'loading' | 'success' | 'error';

export async function getProjects(
  signal?: AbortSignal
): Promise<Project[]> {
  const response = await fetch('/api/projects',  { signal });

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return await response.json();
}
