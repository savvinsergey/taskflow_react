/// <reference types="node" />

import type { Project } from 'contracts';
import { EventEmitter } from 'node:events';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { server } from '../mocks/server';
import { socket } from '../realtime/socket';
import useProjects from './use-projects';

vi.mock('../realtime/socket', async () => {
  const { EventEmitter } = await import('node:events');

  return {
    socket: new EventEmitter(),
  };
});

const mockSocket = socket as unknown as EventEmitter;
const endpoint = 'http://localhost:3001/api/projects';
const project: Project = {
  id: '7c25cda3-81ef-41dc-b586-152356456718',
  name: 'Website redesign',
  description: 'Обновление сайта компании',
  status: 'active',
  tasksCount: 12,
  version: 2,
  createdAt: '2026-12-14T09:00:00.000Z',
  updatedAt: '2026-12-15T09:00:00.000Z',
};

function gate() {
  let release!: () => void;

  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });

  onTestFinished(release);

  return { pending, release };
}

async function renderLoadedProjects() {
  server.use(
    http.get(endpoint, () => HttpResponse.json([project]))
  );

  const hook = renderHook(
    () => useProjects()
  );

  await waitFor(() => expect(hook.result.current.projects).toEqual([project]));

  return hook;
}

describe('useProjects', () => {
  it('после переподключения получает изменения, пропущенные без связи', async () => {
    const { result } = await renderLoadedProjects();
    const updated = { ...project, name: 'Новое название', version: 3 };

    server.use(
      http.get(endpoint, () => HttpResponse.json([updated]))
    );

    act(() => {
      mockSocket.emit('disconnect');
      mockSocket.emit('connect');
    });

    await waitFor(() => expect(result.current.projects).toEqual([updated]));

    expect(result.current.error).toBeNull();
  });

  it('отменяет незавершённый запрос при подключении', async () => {
    const first = gate();

    let signal: AbortSignal | undefined;

    server.use(http.get(endpoint, async ({ request }) => {
      signal = request.signal;
      await first.pending;
      return HttpResponse.json([]);
    }));

    const { result } = renderHook(() => useProjects());

    await waitFor(() => expect(signal?.aborted).toBe(false));

    server.use(
      http.get(endpoint, () => HttpResponse.json([project]))
    );

    act(() => {
      mockSocket.emit('connect');
    });

    await waitFor(() => expect(result.current.projects).toEqual([project]));

    expect(signal?.aborted).toBe(true);
    expect(result.current.error).toBeNull();
  });

  it('сохраняет ссылку для старой и повторной версии, применяет новую', async () => {
    const { result } = await renderLoadedProjects();
    const previous = result.current.projects;

    for (const version of [1, 2]) {
      act(() => { mockSocket.emit('project.updated', { ...project, version }); });

      expect(result.current.projects).toBe(previous);
    }

    const updated = { ...project, version: 3, tasksCount: 15 };

    act(() => { mockSocket.emit('project.updated', updated); });

    expect(result.current.projects).toEqual([updated]);
  });

  it('устаревший HTTP-ответ не возвращает удалённый через сокет проект', async () => {
    const { result } = await renderLoadedProjects();
    const stale = gate();
    const fresh = gate();

    let requests = 0;

    server.use(http.get(endpoint, async () => {
      if (++requests === 1) {
        await stale.pending;
        return HttpResponse.json([project]);
      }

      await fresh.pending;
      return HttpResponse.json([]);
    }));

    act(() => { mockSocket.emit('connect'); });

    await waitFor(() => expect(requests).toBe(1));

    act(() => { mockSocket.emit('project.deleted', { id: project.id }); });

    expect(result.current.projects).toEqual([]);

    stale.release();

    await waitFor(() => expect(requests).toBe(2));

    // Проверяем промежуточное состояние до получения свежего ответа.
    expect(result.current.projects).toEqual([]);

    fresh.release();
  });

  it('после серии событий во время загрузки делает один дополнительный GET', async () => {
    const first = gate();
    const archived = { ...project, status: 'archived', version: 3 };

    let requests = 0;

    server.use(http.get(endpoint, async () => {
      if (++requests === 1) {
        await first.pending;
        return HttpResponse.json([]);
      }
      return HttpResponse.json([archived]);
    }));

    const { result } = renderHook(() => useProjects());

    await waitFor(() => expect(requests).toBe(1));

    act(() => {
      mockSocket.emit('project.created', project);
      mockSocket.emit('projects.archived', { ids: [project.id] });
    });

    expect(result.current.projects[0]?.status).toBe('archived');

    first.release();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(requests).toBe(2);
    expect(result.current.projects).toEqual([archived]);
  });

  it('после ошибки HTTP не повторяет запрос из-за события во время загрузки', async () => {
    const first = gate();

    let requests = 0;

    server.use(http.get(endpoint, async () => {
      requests++;
      await first.pending;
      return new HttpResponse(null, { status: 500 });
    }));

    const { result } = renderHook(() => useProjects());

    await waitFor(() => expect(requests).toBe(1));

    act(() => { mockSocket.emit('project.created', project); });

    first.release();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeTruthy();
    expect(requests).toBe(1);
  });

  it('при unmount снимает все подписки хука', async () => {
    const { unmount } = await renderLoadedProjects();
    const events = ['connect', 'project.created', 'project.updated',
      'project.deleted', 'projects.archived'];

    for (const event of events) {
      expect(mockSocket.listenerCount(event)).toBe(1);
    }

    unmount();

    for (const event of events) {
      expect(mockSocket.listenerCount(event)).toBe(0);
    }
  });
});

