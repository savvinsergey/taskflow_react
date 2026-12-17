import type {Project} from "contracts";

export interface ProjectsStatistics {
  total: number;
  active: number;
  archived: number;
  tasksCount: number;
}

export function getProjectsStatistics(
  projects: readonly Project[]
): ProjectsStatistics {
  return projects.reduce((acc, project) => {
    acc.total++;
    acc.tasksCount += project.tasksCount;
    acc[project.status]++;

    return acc;
  }, {
    total: 0,
    active: 0,
    archived: 0,
    tasksCount: 0
  })
}
