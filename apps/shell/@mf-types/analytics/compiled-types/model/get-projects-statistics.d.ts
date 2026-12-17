import type { Project } from "contracts";
export interface ProjectsStatistics {
    total: number;
    active: number;
    archived: number;
    tasksCount: number;
}
export declare function getProjectsStatistics(projects: readonly Project[]): ProjectsStatistics;
