import type { ProjectsEvents } from 'contracts';
import { socket } from './socket';

export const projectsEventsAdapter: ProjectsEvents = {
    subscribe(listener) {
        socket.on('project.created', listener);
        socket.on('project.updated', listener);
        socket.on('project.deleted', listener);
        socket.on('projects.archived', listener);
        socket.on('connect', listener);

        return () => {
            socket.off('project.created', listener);
            socket.off('project.updated', listener);
            socket.off('project.deleted', listener);
            socket.off('projects.archived', listener);
            socket.off('connect', listener)
        };
    },
};
