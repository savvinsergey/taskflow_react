import {
  Project,
  useArchiveProjectsMutation,
  useDeleteProjectMutation,
  useUpdateProjectMutation
} from '../../../../entities/project';
import {useCallback, useState} from "react";
import {useDispatch} from "react-redux";
import {visibleProjectsDeselected} from "../../../../features/project-selection";

interface UseProjectsActionsParams {
  removeFavorite: (id: Project['id']) => void;
  updatingId?: Project['id'];
}

export function useProjectsActions({
 removeFavorite,
 updatingId,
}: UseProjectsActionsParams) {
  const dispatch = useDispatch();

  const [triggerDelete, deleteState] =
    useDeleteProjectMutation();

  const [triggerArchive, archiveState] =
    useArchiveProjectsMutation();

  const [triggerRestore, restoreState] =
    useUpdateProjectMutation();

  const restoringId = restoreState.isLoading
    ? restoreState.originalArgs?.id
    : undefined;

  const deletingId = deleteState.isLoading
    ? deleteState.originalArgs
    : undefined;

  const archivingIds = archiveState.isLoading
    ? archiveState.originalArgs ?? []
    : [];

  const [actionError, setActionError] =
    useState<string | null>(null);

  const isProjectBusy = (id: Project['id']): boolean => {
    return (
      id === deletingId ||
      id === restoringId ||
      id === updatingId ||
      archivingIds.includes(id)
    );
  }

  const isActionPending =
    archiveState.isLoading ||
    deleteState.isLoading ||
    restoreState.isLoading ||
    updatingId !== undefined;

  const deleteProject = useCallback(
    async (id: Project['id']): Promise<void> => {
      setActionError(null);

      try {
        await triggerDelete(id).unwrap();
        removeFavorite(id);

        dispatch(visibleProjectsDeselected([id]));
      } catch {
        setActionError('Не удалось удалить проект. Попробуйте ещё раз.');
      }
    }, [triggerDelete, removeFavorite, dispatch]
  )

  const restoreProject = useCallback(
    async (id: Project['id'], version: Project['version']): Promise<void> => {
      setActionError(null);

      try {
        await triggerRestore({ id, version, changes: { status: 'active' }}).unwrap();

        dispatch(visibleProjectsDeselected([id]));
      } catch {
        setActionError('Не удалось восстановить проект. Попробуйте ещё раз.');
      }
    }, [triggerRestore, dispatch]
  )

  const archiveProjects = useCallback(
    async (ids: Project['id'][]) => {
      if (!ids.length) return;

      setActionError(null);

      try {
        await triggerArchive(ids).unwrap();

        dispatch(visibleProjectsDeselected(ids));
      } catch {
        setActionError('Не удалось архивировать выбранные проекты. Попробуйте ещё раз.');
      }
    }, [triggerArchive, dispatch]
  )

  const archiveProject = useCallback(
    (id: Project['id']) => archiveProjects([id]),
    [archiveProjects]
  );

  return {
    actionError,
    isProjectBusy,
    isActionPending,
    deleteProject,
    archiveProjects,
    archiveProject,
    restoreProject,
  };
}
