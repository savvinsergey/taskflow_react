import type { useProjectsFilters } from '../model/hooks/use-projects-filters';

type ProjectsFiltersProps = Pick<
  ReturnType<typeof useProjectsFilters>,
  | 'search' | 'setSearch'
  | 'sortOrder' | 'changeSortOrder' | 'isPending'
  | 'statusFilter' | 'setStatusFilter'
  | 'onlyFavorites' | 'setOnlyFavorites'
>;

export function ProjectsFilters({ filters }: { filters: ProjectsFiltersProps }) {
  return (
    <div className="projects-page__filters">
      {filters.isPending && (
        <span role="status">Обновляем сортировку…</span>
      )}
      <div className="projects-page__search-field">
        <label htmlFor="project-search" className="projects-page__label">
          Поиск проектов
        </label>
        <input
          id="project-search"
          type="search"
          placeholder="Найти по названию"
          className="projects-page__input"
          value={filters.search}
          onChange={(e) => filters.setSearch(e.target.value)}
        />
      </div>
      <div className="projects-page__sort-field">
        <label htmlFor="project-sort" className="projects-page__label">Сортировка</label>
        <select
          id="project-sort"
          className="projects-page__select"
          value={filters.sortOrder}
          onChange={(event) => {
            const value = event.target.value;

            if (value === 'asc' || value === 'desc') {
              filters.changeSortOrder(value);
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
          value={filters.statusFilter}
          onChange={(event) => {
            const value = event.target.value;

            if (value === 'active' || value === 'archived' || value === 'all') {
              filters.setStatusFilter(value);
            }
          }}
        >
          <option value="active">Активные</option>
          <option value="archived">Архивные</option>
          <option value="all">Все проекты</option>
        </select>
      </div>
      <div className="projects-page__favorites-row">
        <label htmlFor="only-favorites" className="projects-page__checkbox-label">
          <input
            id="only-favorites"
            className="projects-page__checkbox"
            type="checkbox"
            checked={filters.onlyFavorites}
            onChange={(event) => filters.setOnlyFavorites(event.target.checked)}
          />
          <span>Только избранные</span>
        </label>
      </div>
    </div>
  );
}
