import type { Project } from '../../../../entities/project';
import type { ProjectsFilter, ProjectsFilterResult } from './projects-worker.types';

export function filterProjects(projects: Iterable<Project>, filters: ProjectsFilter): ProjectsFilterResult {
  const { status, sortOrder, search, onlyFavorites, favoriteIds } = filters;
  const query = search.trim().toLowerCase();
  const favorites = onlyFavorites ? new Set(favoriteIds) : null;
  let statusCount = 0;
  let favoriteCount = 0;

  const matches: Project[] = [];
  for (const project of projects) {
    if (status !== 'all' && project.status !== status) continue;
    statusCount++;
    if (favorites && !favorites.has(project.id)) continue;
    favoriteCount++;
    if (project.name.toLowerCase().includes(query)) matches.push(project);
  }

  matches.sort((a, b) => sortOrder === 'asc'
    ? a.name.localeCompare(b.name)
    : b.name.localeCompare(a.name));

  return { ids: matches.map(project => project.id), statusCount, favoriteCount };
}
