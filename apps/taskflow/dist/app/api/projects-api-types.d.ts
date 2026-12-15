import type { Project } from '@taskflow/contracts';
export type CreateProjectInput = Pick<Project, 'name' | 'description'>;
export interface UpdateProjectInput {
    id: Project['id'];
    changes: Partial<Pick<Project, 'name' | 'description' | 'status'>>;
}
//# sourceMappingURL=projects-api-types.d.ts.map