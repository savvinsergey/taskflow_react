import { renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { Project } from '../../../../entities/project';
import { useProjectsWorker } from './use-projects-worker';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('синхронизирует изменения и откат, не пересылая неизменённые проекты', () => {
  const postMessage = vi.fn();
  const terminate = vi.fn();
  vi.stubGlobal('Worker', class {
    postMessage = postMessage;
    terminate = terminate;
  });

  const first: Project = {
    id: '1', name: 'A', description: '', status: 'active', tasksCount: 0,
    version: 1, createdAt: '', updatedAt: '',
  };
  const second = { ...first, id: '2', name: 'B' };
  const third = { ...first, id: '3', name: 'C' };
  const original = [first, second, third];
  const favoriteIds: string[] = [];
  const { rerender, unmount } = renderHook(
    ({ rows, search }) => useProjectsWorker(new Map(rows.map(p => [p.id, p])), {
      search, favoriteIds, status: 'all', onlyFavorites: false, sortOrder: 'asc',
    }),
    { initialProps: { rows: original, search: '' } }
  );
  const edited = { ...first, name: 'Edited', version: first.version + 1 };
  const added = { ...first, id: '4' };
  const archived = [edited, second].map(p => ({ ...p, status: 'archived' as const }));
  rerender({ rows: structuredClone(original), search: '' });
  rerender({ rows: [edited, second, third], search: 'A' });
  rerender({ rows: [...archived, third], search: 'A' });
  rerender({ rows: [edited, second, third], search: 'A' });
  rerender({ rows: [edited, added, third], search: 'A' });

  const messages = postMessage.mock.calls.map(([message]) => message);
  expect(messages.map(m => m.type)).toEqual([
    'INIT', 'FILTER', 'FILTER', 'PATCH', 'FILTER', 'PATCH', 'FILTER',
    'PATCH', 'FILTER', 'PATCH', 'FILTER',
  ]);
  expect(messages[3].upserts).toEqual([edited]);
  expect(messages[5].upserts).toEqual(archived);
  expect(messages[7].upserts).toEqual([edited, second]);
  expect(messages[9]).toEqual({ type: 'PATCH', upserts: [added], deletedIds: ['2'] });
  unmount();
  expect(terminate).toHaveBeenCalledOnce();
});
