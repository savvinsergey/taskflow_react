import type { Project } from '../../../../entities/project';
interface UseProjectsFiltersParams {
    projects: Project[];
    favoriteIds: Project['id'][];
}
export type SortOrder = 'asc' | 'desc';
export type StatusFilter = Project['status'] | 'all';
export declare function useProjectsFilters({ projects, favoriteIds, }: UseProjectsFiltersParams): {
    search: string;
    setSearch: import("react").Dispatch<import("react").SetStateAction<string>>;
    sortOrder: SortOrder;
    setSortOrder: import("react").Dispatch<import("react").SetStateAction<SortOrder>>;
    statusFilter: StatusFilter;
    setStatusFilter: import("react").Dispatch<import("react").SetStateAction<StatusFilter>>;
    onlyFavorites: boolean;
    setOnlyFavorites: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    visibleProjects: Project[];
    summary: string;
    emptyMessage: string;
};
export {};
//# sourceMappingURL=use-projects-filters.d.ts.map