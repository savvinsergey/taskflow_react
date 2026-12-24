import type { Project } from '../../../../entities/project';
export interface UseProjectFavoritesResult {
    favoriteIds: Project['id'][];
    toggleFavorite: (id: Project['id']) => void;
    removeFavorite: (id: Project['id']) => void;
    isFavorite: (id: Project['id']) => boolean;
}
export declare function useProjectFavorites(): UseProjectFavoritesResult;
//# sourceMappingURL=use-project-favorites.d.ts.map