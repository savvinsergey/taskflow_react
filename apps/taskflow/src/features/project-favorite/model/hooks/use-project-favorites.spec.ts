import {act, renderHook} from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useProjectFavorites } from './use-project-favorites';

describe('useProjectFavorites', () => {
  beforeEach(() => {
    localStorage.removeItem('taskflow-favorites');
  });

  it('добавляет проект в избранное', () => {
    const { result } = renderHook(() => useProjectFavorites());

    act(() => {
      result.current.toggleFavorite('1');
    });

    expect(result.current.favoriteIds).toEqual(['1']);
    expect(result.current.isFavorite('1')).toBe(true);
  });

  it('повторный toggleFavorite убирает проект из избранного.', () => {
    const { result } = renderHook(() => useProjectFavorites());

    act(() => {
      result.current.toggleFavorite('1');
    });

    act(() => {
      result.current.toggleFavorite('1');
    });

    expect(result.current.favoriteIds).toEqual([]);
    expect(result.current.isFavorite('1')).toBe(false);
  });

  it('removeFavorite удаляет только указанный проект.', () => {
    const { result } = renderHook(() => useProjectFavorites());

    act(() => {
      result.current.toggleFavorite('1');
      result.current.toggleFavorite('2');
    });

    act(() => {
      result.current.removeFavorite('1');
    });

    expect(result.current.favoriteIds).toEqual(['2']);
    expect(result.current.isFavorite('1')).toBe(false);
    expect(result.current.isFavorite('2')).toBe(true);
  })


  it('восстанавливает избранное после размонтирования', () => {
    const { result, unmount } = renderHook(() => useProjectFavorites());

    act(() => {
      result.current.toggleFavorite('1');
    });

    expect(result.current.favoriteIds).toEqual(['1']);

    unmount();

    const { result: newResult } = renderHook(
      () => useProjectFavorites()
    );

    expect(newResult.current.favoriteIds).toEqual(['1']);
  })

  it('возвращает пустой массив при некорректных данных в localStorage', () => {
    localStorage.setItem(
      'taskflow-favorites',
      JSON.stringify({ name: 'Invalid data' })
    );

    const { result } = renderHook(() => useProjectFavorites());

    expect(result.current.favoriteIds).toEqual([]);
  });
});
