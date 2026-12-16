import { filterProjects } from './filter-projects';
import type { Project } from '../../../../entities/project';
import type {
  WorkerRequest,
  WorkerResponse,
} from './projects-worker.types';

const projects = new Map<Project['id'], Project>();

globalThis.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;

  if (message.type === 'INIT') {
    projects.clear();
    for (const project of message.projects) projects.set(project.id, project);
    return;
  }

  if (message.type === 'PATCH') {
    for (const id of message.deletedIds) projects.delete(id);
    for (const project of message.upserts) projects.set(project.id, project);
    return;
  }

  globalThis.postMessage({
    requestId: message.requestId,
    ...filterProjects(projects.values(), message.filters),
  } satisfies WorkerResponse);
};
