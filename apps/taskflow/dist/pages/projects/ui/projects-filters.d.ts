import type { useProjectsFilters } from '../model/hooks/use-projects-filters';
type ProjectsFiltersProps = Pick<ReturnType<typeof useProjectsFilters>, 'search' | 'setSearch' | 'sortOrder' | 'setSortOrder' | 'statusFilter' | 'setStatusFilter' | 'onlyFavorites' | 'setOnlyFavorites'>;
export declare function ProjectsFilters({ filters }: {
    filters: ProjectsFiltersProps;
}): import("react").JSX.Element;
export {};
//# sourceMappingURL=projects-filters.d.ts.map