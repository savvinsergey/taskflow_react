'use client';

import type { Project } from '@/app/project';
import type { FormEvent } from 'react';
import Link from "next/link";
import {useAppDispatch, useAppSelector} from "@/store/hooks";
import {selectSelectedCount, selectSelectedIdsSet} from "@/store/project-selection-selectors";
import {projectSelectionToggled} from "@/store/project-selection-slice";
import {usePathname, useSearchParams, useRouter} from "next/navigation";

type ProjectsCatalogProps = {
  projects: Project[];
}

type SortOrder = 'asc' | 'desc';
type StatusFilter = 'active' | 'archived' | 'all';

export function ProjectsCatalog({ projects }: ProjectsCatalogProps) {
  const dispatch = useAppDispatch();

  const selectedIdsSet = useAppSelector(selectSelectedIdsSet);
  const selectedCount = useAppSelector(selectSelectedCount);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const params = new URLSearchParams(searchParams.toString());

  const search = params.get("search") ?? "";
  const normalizedSearch = search.trim().toLowerCase()

  const rawStatus = searchParams.get('status');
  const status: StatusFilter =
    rawStatus === 'archived' || rawStatus === 'all'
      ? rawStatus
      : 'active';

  const sort: SortOrder =
    searchParams.get('sort') === 'desc' ? 'desc' : 'asc';

  const visibleProjects = projects
    .filter(
      (project) =>
        (status === 'all' || project.status === status) &&
        project.name.toLowerCase().includes(normalizedSearch)
    )
    .sort((a, b) =>
      sort === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const handleToggleSelection = (projectId: string) => {
    dispatch(projectSelectionToggled(projectId));
  }

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const value = String(formData.get('search') ?? '').trim();

    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set('search', value);
    } else {
      params.delete('search');
    }

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  const updateFilter = (
    name: 'status' | 'sort',
    value: StatusFilter | SortOrder
  ): void => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(name, value);

    router.push(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }

  return (
    <div className="projects-page">
      <div className="projects-page__selection" role="group" aria-label="Массовые действия">
        <div className="projects-page__selection-controls">
          <span className="projects-page__selection-count" aria-live="polite">Выбрано: {selectedCount}</span>
        </div>
      </div>
      <div className="projects-page__filters">
        <div className="projects-page__search-field">
          <form className="projects-page__search-form" onSubmit={handleSearchSubmit}>
            <label htmlFor="project-search" className="projects-page__label">Поиск проектов</label>
            <div className="projects-page__search-controls">
            <input
              className="projects-page__input"
              placeholder="Найти по названию"
              key={search}
              id="project-search"
              name="search"
              type="search"
              defaultValue={search}
            />
            <button type="submit" className="projects-page__search-button">Найти</button>
            </div>
          </form>
        </div>
        <div className="projects-page__sort-field">
          <label htmlFor="project-sort" className="projects-page__label">Сортировка</label>
          <select
            id="project-sort"
            className="projects-page__select"
            value={sort}
            onChange={(event) => {
              const value = event.target.value;

              if (value === 'asc' || value === 'desc') {
                updateFilter('sort',value);
              }
            }}
          >
            <option value="asc">По возрастанию</option>
            <option value="desc">По убыванию</option>
          </select>
        </div>
        <div className="projects-page__status-field">
          <label htmlFor="project-status" className="projects-page__label">Статус</label>
          <select
            id="project-status"
            className="projects-page__select"
            value={status}
            onChange={(event) => {
              const value = event.target.value;

              if (value === 'active' || value === 'archived' || value === 'all') {
                updateFilter('status',value);
              }
            }}
          >
            <option value="active">Активные</option>
            <option value="archived">Архивные</option>
            <option value="all">Все проекты</option>
          </select>
        </div>
      </div>
      <p className="projects-page__summary" aria-live="polite">Найдено проектов: {visibleProjects.length}</p>
      {visibleProjects.length > 0 ? (
        <div className="projects-page__grid">{visibleProjects.map((project) => (
          <article key={project.id} className={`project-card${selectedIdsSet.has(project.id) ? ' project-card--selected' : ''}`}>
            <span className={`project-status project-status--${project.status}`}>{project.status === 'active' ? 'Активный' : 'Архивный'}</span>
            <h2 className="project-card__title">
              <Link className="project-card__link" href={`/projects/${project.id}`}>
                {project.name}
              </Link>
            </h2>
            <p className="project-card__description">{project.description || 'Описание пока не добавлено'}</p>
            <p className="project-card__count"><strong className="project-card__number">{project.tasksCount}</strong> задач</p>
            <label className="project-card__selection-label">
              <input
                className="project-card__selection-checkbox"
                type="checkbox"
                aria-label={`Выбрать проект: ${project.name}`}
                checked={selectedIdsSet.has(project.id)}
                onChange={() => handleToggleSelection(project.id)}
              />
              <span>{selectedIdsSet.has(project.id) ? 'Проект выбран' : 'Выбрать проект'}</span>
            </label>
          </article>
        ))}</div>
      ) : (
        <p className="empty-state">Проекты не найдены. Попробуйте изменить запрос или статус.</p>
      )}
    </div>
  );
}
