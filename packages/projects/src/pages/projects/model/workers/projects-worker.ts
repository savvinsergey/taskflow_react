import { filterProjects } from './filter-projects';
import type { Project } from '../../../../entities/project';
import type {
  WorkerRequest,
  WorkerResponse,
} from './projects-worker.types';

let projects: Project[] = [];

globalThis.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;

  if (message.type === 'INIT') {
    projects = message.projects;
    return;
  }

  globalThis.postMessage({
    requestId: message.requestId,
    ...filterProjects(projects, message.filters),
  } satisfies WorkerResponse);
};
