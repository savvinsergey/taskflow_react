import type { Project } from '../project';

export type CreateProjectInput = Pick<
  Project,
  'name' | 'description'
>;

export interface UpdateProjectInput {
  id: Project['id'];
  changes: Partial<
    Pick<Project, 'name' | 'description' | 'status'>
  >;
}
