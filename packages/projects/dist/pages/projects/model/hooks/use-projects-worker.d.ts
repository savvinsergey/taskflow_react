import type { Project } from '../../../../entities/project';
import type { ProjectsFilter } from '../workers/projects-worker.types';
export declare function useProjectsWorker(projects: Project[], filters: ProjectsFilter): {
    visibleIds: string[];
    statusCount: number;
    favoriteCount: number;
    isProcessing: boolean;
};
//# sourceMappingURL=use-projects-worker.d.ts.map