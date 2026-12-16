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

type ProjectsById = ReadonlyMap<Project['id'], Project>;

function syncProjects(worker: Worker, previous: ProjectsById | null, current: ProjectsById) {
  if (!previous) {
    worker.postMessage({ type: 'INIT', projects: [...current.values()] } satisfies WorkerRequest);
    return;
  }

  const upserts: Project[] = [];
  const deletedIds: Project['id'][] = [];
  for (const [id, project] of current) {
    const prev = previous.get(id);
    // Optimistic archiving and rollback can change status before the server bumps version.
    if (!prev || prev.version !== project.version || prev.status !== project.status) {
      upserts.push(project);
    }
  }
  for (const id of previous.keys()) {
    if (!current.has(id)) deletedIds.push(id);
  }
  if (upserts.length || deletedIds.length) {
    worker.postMessage({ type: 'PATCH', upserts, deletedIds } satisfies WorkerRequest);
  }
}

export function useProjectsWorker(
  projects: ProjectsById,
  filters: ProjectsFilter
) {
  const workerRef = useRef<Worker | null>(null);
  const synced = useRef<ProjectsById | null>(null);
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
        synced.current = null;
        worker.terminate();
        workerRef.current = null;
      };
    } catch {
      setFallback(true);
      return;
    }
  }, [fallback]);

  useEffect(() => {
    const worker = workerRef.current;
    if (!worker) return;

    const requestId = ++requestIdRef.current;
    worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => {
      if (data.requestId === requestId) setResult({ request, data });
    };

    try {
      if (synced.current !== request.projects) {
        syncProjects(worker, synced.current, request.projects);
        synced.current = request.projects;
      }
      worker.postMessage({
        type: 'FILTER', requestId, filters: request.filters,
      } satisfies WorkerRequest);
    } catch {
      setFallback(true);
    }

    return () => { worker.onmessage = null; };
  }, [request]);

  const local = useMemo(
    () => fallback ? filterProjects(request.projects.values(), request.filters) : null,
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
