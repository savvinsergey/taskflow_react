import {getProjects} from "../api/get-projects";
import {useEffect, useState} from "react";
import type {Project} from "contracts";
import {socket} from "../realtime/socket";

export default function useProjects () {
  const [loading, setLoading] = useState<boolean>(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let controller: AbortController | null = null;
    let isFetching = false;
    let isDirty = false;

    const markAsDirty = () => {
      if (isFetching) {
        isDirty = true;
      }
    };

    const handleProjectCreated = (project: Project) => {
      markAsDirty();
      setProjects(previous => {
        if (previous.some(item => item.id === project.id)) {
          return previous;
        }

        return [...previous, project];
      });
    }

    const handleProjectUpdated = (project: Project) => {
      markAsDirty();
      setProjects(previous => {
        const index = previous.findIndex(item => item.id === project.id);

        if (index === -1 || previous[index].version >= project.version) {
          return previous;
        }

        const updated = [...previous];
        updated[index] = project;

        return updated;
      });
    };

    const handleProjectDeleted = ({ id }: { id: Project['id'] }) => {
      markAsDirty();
      setProjects(previous =>
        previous.filter(item => item.id !== id)
      );
    }

    const handleProjectsArchived = ({ ids }: { ids: Project['id'][]}) => {
      const idsSet = new Set(ids);

      markAsDirty();
      setProjects(previous =>
        previous
          .map(item => {
            if (idsSet.has(item.id) && item.status === 'active') {
              return {...item, status: 'archived' }
            }
            return item;
          })
      );
    }

    const loadProjects = async () => {
      controller?.abort();

      const currentController = new AbortController();
      controller = currentController;

      setError(null);
      try {
        isFetching = true;
        isDirty = false

        const projects = await getProjects(currentController.signal);

        if (currentController.signal.aborted) return;

        if (!isDirty) {
          setProjects(projects);
        }
      } catch(err: unknown) {
        if (currentController.signal.aborted) return;

        isDirty = false;
        setError(
          err instanceof Error
            ? err.message
            : 'Не удалось загрузить проекты'
        );
      } finally {
        if (!currentController.signal.aborted) {
          isFetching = false;
          if (isDirty) {
            void loadProjects();
          } else {
            setLoading(false);
          }
        }
      }
    };

    const handleConnect = () => {
      void loadProjects();
    };

    socket.on('project.created', handleProjectCreated);
    socket.on('project.updated', handleProjectUpdated);
    socket.on('project.deleted', handleProjectDeleted);
    socket.on('projects.archived', handleProjectsArchived);

    socket.on('connect', handleConnect);

    void loadProjects();

    return () => {
      controller?.abort();

      socket.off('connect', handleConnect);

      socket.off('project.created', handleProjectCreated);
      socket.off('project.updated', handleProjectUpdated);
      socket.off('project.deleted', handleProjectDeleted);
      socket.off('projects.archived', handleProjectsArchived);
    };
  }, []);

  return {
    loading,
    projects,
    error,
  }
}
