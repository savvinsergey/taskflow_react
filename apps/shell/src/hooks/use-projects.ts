import {getProjects} from "../api/get-projects";
import {useEffect, useState} from "react";
import {Project} from "contracts";

export default function useProjects () {
  const [loading, setLoading] = useState<boolean>(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadProjects = async () => {
      setError(null);

      try {
        const projects = await getProjects(controller.signal);
        setProjects(projects);
      } catch(err: unknown) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : 'Не удалось загрузить проекты'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadProjects();

    return () => controller.abort();
  },[])

  return {
    loading,
    projects,
    error,
  }
}
