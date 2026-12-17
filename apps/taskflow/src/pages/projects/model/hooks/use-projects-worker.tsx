import { useEffect, useMemo, useRef, useState } from 'react';
import type { Project } from '../../../../entities/project';
import type {
  ProjectsFilter,
  ProjectsFilterResult,
  WorkerRequest,
  WorkerResponse,
} from '../workers/projects-worker.types';

import { filterProjects } from '../workers/filter-projects';

const EMPTY_IDS: Project['id'][] = [];

export function useProjectsWorker(
  projects: Project[],
  filters: ProjectsFilter
) {
  const workerRef = useRef<Worker | null>(null);
  const requestIdRef = useRef(0);

  const [fallback, setFallback] = useState(typeof Worker === 'undefined');
  const { search, status, sortOrder, onlyFavorites } = filters;
  const favoriteIds = onlyFavorites ? filters.favoriteIds : EMPTY_IDS;
  const request = useMemo(() => ({
    projects,
    filters: { search, status, sortOrder, onlyFavorites, favoriteIds },
  }), [projects, search, status, sortOrder, onlyFavorites, favoriteIds]);

  const [result, setResult] = useState<{
    request: typeof request;
    data: WorkerResponse;
  } | null>(null);

  useEffect(() => {
    if (fallback) return;

    try {
      const worker = new Worker(
        new URL('../workers/projects-worker.ts', import.meta.url),
        { type: 'module' }
      );

      workerRef.current = worker;
      worker.onerror = worker.onmessageerror = () => setFallback(true);

      return () => {
        worker.terminate();
        workerRef.current = null;
      };
    } catch {
      setFallback(true);
      return;
    }
  }, [fallback]);

  useEffect(() => {
    try {
      workerRef.current?.postMessage({ type: 'INIT', projects } satisfies WorkerRequest);
    } catch {
      setFallback(true);
    }
  }, [projects]);

  useEffect(() => {
    const worker = workerRef.current;
    if (!worker) return;

    const requestId = ++requestIdRef.current;
    worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => {
      if (data.requestId === requestId) setResult({ request, data });
    };

    try {
      worker.postMessage({
        type: 'FILTER', requestId, filters: request.filters,
      } satisfies WorkerRequest);
    } catch {
      setFallback(true);
    }

    return () => { worker.onmessage = null; };
  }, [request]);

  const local = useMemo(
    () => fallback ? filterProjects(request.projects, request.filters) : null,
    [fallback, request]
  );
  const data: ProjectsFilterResult | undefined = local ?? result?.data;
  return {
    visibleIds: data?.ids ?? EMPTY_IDS,
    statusCount: data?.statusCount ?? 0,
    favoriteCount: data?.favoriteCount ?? 0,
    isProcessing: !fallback && result?.request !== request,
  };
}
