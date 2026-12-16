import type { Project } from '../../../../entities/project';
import type { ProjectsFilter } from '../workers/projects-worker.types';
type ProjectsById = ReadonlyMap<Project['id'], Project>;
export declare function useProjectsWorker(projects: ProjectsById, filters: ProjectsFilter): {
    visibleIds: string[];
    statusCount: number;
    favoriteCount: number;
    isProcessing: boolean;
};
export {};
//# sourceMappingURL=use-projects-worker.d.ts.map