import {type Project, useGetProjectsQuery} from '../../../../entities/project';
import {useProjectEditor} from "../../../../features/project-editor";
import {useProjectFavorites} from "../../../../features/project-favorite";
import {useProjectsFilters} from "./use-projects-filters";
import {useProjectsActions} from "./use-projects-actions";
import {useDispatch, useSelector} from "react-redux";
import {
  projectSelectionCleared,
  projectSelectionToggled,
  selectSelectedCount,
  selectSelectedIds,
  selectSelectedIdsSet,
  visibleProjectsDeselected,
  visibleProjectsSelected
} from "../../../../features/project-selection";
import {useCallback} from "react";

const EMPTY_PROJECTS: Project[] = [];

export function useProjectsPage() {
  const dispatch = useDispatch();

  const query = useGetProjectsQuery({ search: '' });
  const projects = query.currentData ?? EMPTY_PROJECTS;
  const hasData = query.currentData !== undefined;

  const editor = useProjectEditor();

  const favorites = useProjectFavorites();

  const filters = useProjectsFilters({
    projects,
    favoriteIds: favorites.favoriteIds,
  });

  const actions = useProjectsActions({
    removeFavorite: favorites.removeFavorite,
    updatingId: editor.updatingId,
  });

  const editorState = editor.editor;
  const initialFormValues = editorState?.mode === 'edit'
    ? projects.find(({ id }) => id === editorState.projectId)
    : undefined;

  const submitLabel = editorState?.mode === 'edit'
    ? 'Сохранить' : 'Создать'

  const selectedIdsSet = useSelector(selectSelectedIdsSet);
  const selectedIds = useSelector(selectSelectedIds);
  const selectedCount = useSelector(selectSelectedCount);
  const selectedActiveIds = projects
    .filter(
      (project) =>
        project.status === 'active' &&
        selectedIdsSet.has(project.id)
    )
    .map((project) => project.id);

  const visibleIds = new Set(
    filters.visibleProjects.map(project => project.id)
  );
  const hasHiddenSelection = selectedIds.some(
    id => !visibleIds.has(id)
  );

  const allVisibleSelected =
    filters.visibleProjects.length > 0 &&
    filters.visibleProjects.every((project) =>
      selectedIdsSet.has(project.id)
    );

  const toggleSelection = useCallback(
    (projectId: Project['id']) => {
      dispatch(projectSelectionToggled(projectId));
    }, [dispatch]
  )

  const toggleAllVisible = () => {
    const allVisibleProjectsIds = filters.visibleProjects
      .map((project) => project.id);

    dispatch(
      allVisibleSelected
        ? visibleProjectsDeselected(allVisibleProjectsIds)
        : visibleProjectsSelected(allVisibleProjectsIds)
    )
  }

  const clearSelection = () => {
    dispatch(projectSelectionCleared());
  }

  return {
    query: {
      ...query,
      hasData
    },
    editor: {
      ...editor,
      initialFormValues,
      submitLabel,
    },
    favorites,
    filters,
    actions,
    selection: {
      selectedIdsSet,
      selectedCount,
      selectedActiveIds,
      allVisibleSelected,
      hasHiddenSelection,
      toggleSelection,
      toggleAllVisible,
      clearSelection,
    },
  };
}
