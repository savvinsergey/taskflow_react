import type { Project } from '../entities/project';
export type ProjectChanges = Partial<Pick<Project, 'name' | 'description' | 'status'>>;
export declare function getProjectsSnapshot(): Project[];
export declare function resetProjectsDb(): void;
export declare function createProject(name: Project['name'], description: Project['description']): Project;
export declare function updateProject(id: Project['id'], changes: ProjectChanges): Project | undefined;
export declare function deleteProject(id: string): boolean;
export declare function massArchiveProjects(ids: Project['id'][]): void;
//# sourceMappingURL=projects-db.d.ts.map