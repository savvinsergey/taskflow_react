import { useProjectsWorker } from './use-projects-worker';
import type { Project } from '../../../../entities/project';
import {useDeferredValue, useMemo, useState, useTransition} from "react";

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

  const [isPending, startTransition] = useTransition();
  const deferredSearch = useDeferredValue(search);

  const projectsById = useMemo(
    () => new Map(projects.map(project => [project.id, project])),
    [projects]
  );
  const { visibleIds, statusCount, favoriteCount, isProcessing } =
    useProjectsWorker(projectsById, {
      search: deferredSearch,
      status: statusFilter,
      sortOrder,
      onlyFavorites,
      favoriteIds,
    });

  const isSearchPending = search !== deferredSearch || isProcessing;
  const visibleProjects = useMemo(
    () => visibleIds.map(id => projectsById.get(id)).filter(project => project !== undefined),
    [visibleIds, projectsById]
  );

  const summary = isSearchPending ? 'Обновляем список…' :
    deferredSearch.trim() || onlyFavorites
      ? `Найдено: ${visibleProjects.length}`
      : `${countLabels[statusFilter]}: ${statusCount}`;

  const emptyMessage = isSearchPending ? summary : statusCount === 0
    ? emptyMessages[statusFilter]
    : onlyFavorites && favoriteCount === 0
      ? 'В избранном нет проектов с выбранным статусом'
      : 'По вашему запросу ничего не найдено';

  const changeSortOrder = (order: SortOrder): void => {
    startTransition(() => {
      setSortOrder(order);
    });
  }

  return {
    search,
    setSearch,
    sortOrder,
    changeSortOrder,
    isPending,
    statusFilter,
    setStatusFilter,
    onlyFavorites,
    setOnlyFavorites,
    visibleProjects,
    summary,
    emptyMessage,
    isSearchPending,
  };
}
