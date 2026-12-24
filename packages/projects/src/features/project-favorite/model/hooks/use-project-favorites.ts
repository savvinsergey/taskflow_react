import {useLocalStorage} from "../../../../shared/lib/hooks";
import type { Project } from '../../../../entities/project';
import {favoriteIdsSchema} from "../favorite-ids.schema";
import {useCallback} from "react";

export interface UseProjectFavoritesResult {
  favoriteIds: Project['id'][];
  toggleFavorite: (id: Project['id']) => void;
  removeFavorite: (id: Project['id']) => void;
  isFavorite: (id: Project['id']) => boolean;
}

const STORAGE_KEY = 'taskflow-favorites';

export function useProjectFavorites(): UseProjectFavoritesResult {
  const [favoriteIds, setFavoriteIds] = useLocalStorage<Project['id'][]>(
    STORAGE_KEY, [], favoriteIdsSchema
  );

  const toggleFavorite = useCallback((id: Project['id']) => {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((projectId) => projectId !== id)
        : [...previous, id]
    );
  }, [setFavoriteIds]);

  const removeFavorite = useCallback((id: Project['id']) => {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((projectId) => projectId !== id)
        : previous
    );
  }, [setFavoriteIds])

  const isFavorite = (id: Project['id']): boolean => {
    return favoriteIds.includes(id);
  }

  return {
    favoriteIds,
    toggleFavorite,
    removeFavorite,
    isFavorite
  }
}
