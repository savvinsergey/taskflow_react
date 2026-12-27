import type { Project } from 'contracts';
export type CreateProjectInput = Pick<Project, 'name' | 'description'>;
export interface UpdateProjectInput {
    id: Project['id'];
    version: Project['version'];
    changes: Partial<Pick<Project, 'name' | 'description' | 'status'>>;
}
//# sourceMappingURL=projects-api-types.d.ts.map