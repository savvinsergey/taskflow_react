import type {Project} from '@taskflow/contracts';

interface GetProjectsArgs {
  search?: string;
  status?: 'active' | 'archived';
  sort?: 'asc' | 'desc';
}

export async function getProjects({ search, sort, status} : GetProjectsArgs = {}): Promise<Project[]> {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error('Не задан API_URL');
  }

  const url = new URL('projects', apiUrl);
  if (search) {
    url.searchParams.set('search', search);
  }

  url.searchParams.set('sort', sort ?? 'asc');

  if (status) {
    url.searchParams.set('status', status);
  }

  const response = await fetch(url,
    {
      cache: 'no-store',
    });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить проекты: ${response.status}`);
  }

  return response.json();
}

export async function getProject(
  id: string
): Promise<Project | null> {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error('Не задан API_URL');
  }

  const response = await fetch(
    new URL(`projects/${encodeURIComponent(id)}`, apiUrl),
    { cache: 'no-store' }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Не удалось загрузить проект: ${response.status}`
    );
  }

  return response.json();
}
