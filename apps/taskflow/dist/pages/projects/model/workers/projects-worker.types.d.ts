import type { Project } from '../../../../entities/project';
export interface ProjectsFilter {
    search: string;
    status: Project['status'] | 'all';
    sortOrder: 'asc' | 'desc';
    onlyFavorites: boolean;
    favoriteIds: Project['id'][];
}
export type WorkerRequest = {
    type: 'INIT';
    projects: Project[];
} | {
    type: 'PATCH';
    upserts: Project[];
    deletedIds: Project['id'][];
} | {
    type: 'FILTER';
    requestId: number;
    filters: ProjectsFilter;
};
export interface ProjectsFilterResult {
    statusCount: number;
    favoriteCount: number;
    ids: Project['id'][];
}
export interface WorkerResponse extends ProjectsFilterResult {
    requestId: number;
}
//# sourceMappingURL=projects-worker.types.d.ts.map