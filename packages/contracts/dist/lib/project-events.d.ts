import type { Project } from './project.js';
export interface ServerToClientEvents {
    'project.created': (project: Project) => void;
    'project.updated': (project: Project) => void;
    'project.deleted': (payload: {
        id: Project['id'];
    }) => void;
    'projects.archived': (payload: {
        ids: Project['id'][];
    }) => void;
}
//# sourceMappingURL=project-events.d.ts.map