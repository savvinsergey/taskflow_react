import './app.css';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Project} from "./project";
import {useEffect, useState} from "react";
import {Button} from "./ui/Button/button";
import {useAppDispatch, useAppSelector} from "./store/hooks";
import {themeToggled} from "./store/settings-slice";
import {visibleProjectsDeselected} from "./store/project-selection-slice";
import {
  useArchiveProjectsMutation,
  useCreateProjectMutation,
  useDeleteProjectMutation,
  useGetProjectsQuery,
  useUpdateProjectMutation
} from "./api/projects-api-slice";
import {ProjectFormValues} from "./ProjectsPage/ProjectForm/project-form.schema";
import {ProjectSaveResult} from "./project-save-result";

export type EditorState =
  | { mode: 'create' }
  | { mode: 'edit'; projectId: Project['id'] }
  | null;

export function App() {
  const theme = useAppSelector((state) => state.settings.theme);
  const dispatch = useAppDispatch();
  const {
    currentData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProjectsQuery({ search: '' });

  const [createProject, { isLoading: isCreating }] =
    useCreateProjectMutation();

  const [updateProject, updateState] =
    useUpdateProjectMutation();

  const [deleteProject, deleteState] =
    useDeleteProjectMutation();

  const [archiveProjects, archiveState] =
    useArchiveProjectsMutation();

  const updatingId = updateState.isLoading
    ? updateState.originalArgs?.id
    : undefined;

  const isUpdating = updateState.isLoading;

  const deletingId = deleteState.isLoading
    ? deleteState.originalArgs
    : undefined;

  const archivingIds = archiveState.isLoading
    ? archiveState.originalArgs ?? []
    : [];

  const projects = currentData ?? [];
  const hasData = currentData !== undefined;

  const [saveError, setSaveError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Project['id'][]>([]);
  const [editor, setEditor] = useState<EditorState>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('taskflow-theme', theme);
    } catch {
      console.error('Не удалось сменить тему')
    }
  }, [theme]);

  async function handleDeleteProject(id: Project['id']): Promise<void> {
    setActionError(null);

    try {
      await deleteProject(id).unwrap();

      setFavoriteIds((previous) =>
        previous.filter((projectId) => projectId !== id)
      );

      dispatch(visibleProjectsDeselected([id]));
    } catch {
      setActionError('Не удалось удалить проект. Попробуйте ещё раз.');
    }
  }

  async function handleArchiveProject(id: Project['id']): Promise<void> {
    setActionError(null);

    try {
      await archiveProjects([id]).unwrap();

      dispatch(visibleProjectsDeselected([id]));
    } catch {
      setActionError('Не удалось архивировать проект. Попробуйте ещё раз.');
    }
  }

  async function handleRestoreProject(id: Project['id']): Promise<void> {
    setActionError(null);

    try {
      await updateProject({ id, changes: { status: 'active' }}).unwrap();

      dispatch(visibleProjectsDeselected([id]));
    } catch {
      setActionError('Не удалось восстановить проект. Попробуйте ещё раз.');
    }
  }

  async function handleSaveProject(values: ProjectFormValues, projectId?: Project['id']): Promise<ProjectSaveResult> {
    setSaveError(null);

    try {
      if (projectId !== undefined) {
        await updateProject({
          id: projectId,
          changes: values
        }).unwrap();
      } else {
        await createProject(values).unwrap();
      }

      setEditor(null);
      return { success: true };
    } catch(error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'status' in error &&
        error.status === 409 &&
        'data' in error
      ) {
        const data = error.data;

        if (
          typeof data === 'object' &&
          data !== null &&
          'fieldErrors' in data
        ) {
          const fieldErrors = data.fieldErrors;

          if (
            typeof fieldErrors === 'object' &&
            fieldErrors !== null &&
            'name' in fieldErrors &&
            typeof fieldErrors.name === 'string'
          ) {
            return {
              success: false,
              fieldErrors: { name: fieldErrors.name },
            };
          }
        }
      }

      setSaveError('Не удалось сохранить проект');
      return { success: false };
    }
  }

  function handleCreateProject(): void {
    setSaveError(null);
    setEditor({ mode: 'create' });
  }

  function handleEditProject(projectId: Project['id']): void {
    setSaveError(null);
    setEditor({
      mode: 'edit',
      projectId,
    });
  }

  function handleCancelProject(): void {
    setEditor(null);
  }

  function handleToggleTheme(): void {
    dispatch(themeToggled());
  }

  async function handleArchiveAllSelectedProjects(ids: Project['id'][]) {
    setActionError(null);

    try {
      await archiveProjects(ids).unwrap();

      dispatch(visibleProjectsDeselected(ids));
    } catch {
      setActionError('Не удалось архивировать выбранные проекты. Попробуйте ещё раз.');
    }
  }

  function handleToggleFavorite(id: Project['id']): void {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((projectId) => projectId !== id)
        : [...previous, id]
    );
  }

  return (
    <PageLayout
      title="TaskFlow"
      subtitle="Управление проектами"
      actions={
        <Button onClick={handleToggleTheme}>
          Изменить тему
        </Button>
      }
    >
      {isLoading && (
        <section className="request-state" role="status" aria-live="polite">
          <span className="request-state__spinner" aria-hidden="true" />
          <h2 className="request-state__title">Загружаем проекты…</h2>
          <p className="request-state__description">Подготавливаем ваше рабочее пространство.</p>
        </section>
      )}
      {isFetching && !isLoading && (
        <p className="app-notice app-notice--updating" role="status">
          <span className="app-notice__spinner" aria-hidden="true" />
          Обновляем список…
        </p>
      )}
      {actionError && (
        <p className="app-notice app-notice--error" role="alert">
          {actionError}
        </p>
      )}
      {isError && (
        <section className="request-state request-state--error" role="alert">
          <span className="request-state__icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6m0 4h.01" />
            </svg>
          </span>
          <h2 className="request-state__title">Не удалось загрузить проекты</h2>
          <div className="request-state__actions">
            <Button disabled={isFetching}
                    onClick={() => refetch()}>
              Повторить
            </Button>
          </div>
        </section>
      )}
      { hasData &&
        <ProjectsPage
          projects = {projects}
          editor= {editor}
          favoriteIds={favoriteIds}
          isSubmitting={isCreating || isUpdating}
          deletingId={deletingId}
          updatingId={updatingId}
          archivingIds={archivingIds}
          saveError={saveError}
          onCreate= {handleCreateProject}
          onEdit= {handleEditProject}
          onSave= {handleSaveProject}
          onCancel= {handleCancelProject}
          onDelete = {handleDeleteProject}
          onArchive = {handleArchiveProject}
          onRestore = {handleRestoreProject}
          onToggleFavorite = {handleToggleFavorite}
          onArchiveAllSelected = {handleArchiveAllSelectedProjects}
        />
      }
    </PageLayout>
  );
}

export default App;


