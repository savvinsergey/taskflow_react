export type ProjectStatus = 'active' | 'archived';
export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    tasksCount: number;
    version: number;
    createdAt: string;
    updatedAt: string;
}
//# sourceMappingURL=project.d.ts.map