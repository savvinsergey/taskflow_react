import type { Project } from '../../../../entities/project';
import {useState} from "react";
import {useDebouncedValue} from "../../../../shared/lib/hooks";

interface UseProjectsFiltersParams {
  projects: Project[];
  favoriteIds: Project['id'][];
}

export type SortOrder = 'asc' | 'desc';
export type StatusFilter = Project['status'] | 'all';

const countLabels: Record<StatusFilter, string> = {
  active: 'Активных проектов',
  archived: 'Архивных проектов',
  all: 'Всего проектов',
};

const emptyMessages: Record<StatusFilter, string> = {
  active: 'Активных проектов пока нет',
  archived: 'Архивных проектов пока нет',
  all: 'Проектов пока нет',
};

export function useProjectsFilters({
 projects,
 favoriteIds,
}: UseProjectsFiltersParams) {
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('active');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);

  const debouncedSearch = useDebouncedValue(search, 300);
  const normalizedSearch = debouncedSearch.trim().toLowerCase();

  const statusFilteredProjects = projects.filter(
    (project) => statusFilter === 'all' || project.status === statusFilter
  );
  const favoriteFilteredProjects = statusFilteredProjects.filter(
    (project) => !onlyFavorites || favoriteIds.includes(project.id)
  );
  const visibleProjects = favoriteFilteredProjects
    .filter((project) =>
      project.name.toLowerCase().includes(normalizedSearch)
    )
    .sort(
      (a, b) =>
        sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
    );

  const summary =
    normalizedSearch || onlyFavorites
      ? `Найдено: ${visibleProjects.length}`
      : `${countLabels[statusFilter]}: ${statusFilteredProjects.length}`;

  const emptyMessage = statusFilteredProjects.length === 0
    ? emptyMessages[statusFilter]
    : onlyFavorites && favoriteFilteredProjects.length === 0
      ? 'В избранном нет проектов с выбранным статусом'
      : 'По вашему запросу ничего не найдено';

  return {
    search,
    setSearch,
    sortOrder,
    setSortOrder,
    statusFilter,
    setStatusFilter,
    onlyFavorites,
    setOnlyFavorites,
    visibleProjects,
    summary,
    emptyMessage,
  };
}
