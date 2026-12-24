import type { Project } from '../../../../../packages/projects/src/entities/project';
export type LoadingStatus = 'idle' | 'loading' | 'success' | 'error';
export declare function getProjects(signal?: AbortSignal): Promise<Project[]>;
//# sourceMappingURL=projects-api.d.ts.map