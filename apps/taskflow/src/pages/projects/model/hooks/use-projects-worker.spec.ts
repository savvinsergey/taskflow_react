import { act, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { Project } from '../../../../entities/project';
import { useProjectsWorker } from './use-projects-worker';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('обновляет данные через INIT, фильтрует без повторного INIT и игнорирует старые ответы', () => {
  const postMessage = vi.fn();
  const terminate = vi.fn();
  const worker = { postMessage, terminate, onmessage: vi.fn() };
  vi.stubGlobal('Worker', vi.fn(function () { return worker; }));

  const first: Project = {
    id: '1', name: 'A', description: '', status: 'active', tasksCount: 0,
    version: 1, createdAt: '', updatedAt: '',
  };
  const second = { ...first, id: '2', name: 'B' };
  const third = { ...first, id: '3', name: 'C' };
  const original = [first, second, third];
  const favoriteIds: string[] = [];
  const { result, rerender, unmount } = renderHook(
    ({ rows, search }) => useProjectsWorker(rows, {
      search, favoriteIds, status: 'all', onlyFavorites: false, sortOrder: 'asc',
    }),
    { initialProps: { rows: original, search: '' } }
  );
  rerender({ rows: original, search: 'A' });
  const updated = [second, third];
  rerender({ rows: updated, search: 'A' });

  const messages = postMessage.mock.calls.map(([message]) => message);
  expect(messages.map(m => m.type)).toEqual([
    'INIT', 'FILTER', 'FILTER', 'INIT', 'FILTER',
  ]);
  expect(messages[3].projects).toEqual(updated);
  expect(messages[4].filters.search).toBe('A');

  function respond(requestId: number, ids: string[]) {
    act(() => worker.onmessage({ data: { requestId, ids, statusCount: 2, favoriteCount: 2 } }));
  }

  respond(messages[2].requestId, ['1']);
  expect(result.current.isProcessing).toBe(true);
  respond(messages[4].requestId, []);
  expect(result.current.isProcessing).toBe(false);
  expect(result.current.visibleIds).toEqual([]);
  expect(postMessage).toHaveBeenCalledTimes(5);

  unmount();
  expect(terminate).toHaveBeenCalledOnce();
});
