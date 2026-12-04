import './app.css';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Project} from "./project";
import {useEffect, useState} from "react";
import {ProjectFormValues} from "./ProjectsPage/ProjectForm/project-form";
import {Button} from "./ui/Button/button";
import {useAppDispatch, useAppSelector} from "./store/hooks";
import {themeToggled} from "./store/settings-slice";
import {projectSelectionCleared, visibleProjectsDeselected} from "./store/project-selection-slice";
import {getProjects, LoadingStatus} from "./api/projects-api";

export type EditorState =
  | { mode: 'create' }
  | { mode: 'edit'; projectId: Project['id'] }
  | null;

export function App() {
  const theme = useAppSelector((state) => state.settings.theme);
  const dispatch = useAppDispatch();

  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<LoadingStatus>('idle');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Project['id'][]>([]);
  const [editor, setEditor] = useState<EditorState>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('taskflow-theme', theme);
    } catch {
      console.error('Не удалось сменить тему')
    }
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setStatus('loading');
      setLoadError(null);

      try {
        const projects = await getProjects(controller.signal);

        if (controller.signal.aborted) return;

        setStatus('success');
        setProjects(projects);
      } catch(error: unknown) {
        if (controller.signal.aborted) return;

        setStatus('error');
        setLoadError( error instanceof Error
          ? error.message
          : 'Не удалось загрузить проекты');
      }
    }

    void load();

    return () => controller.abort();
  }, [reloadKey])

  function handleDeleteProject(id: Project['id']): void {
    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
    );

    setFavoriteIds((previous) =>
      previous.filter((projectId) => projectId !== id)
    );

    dispatch(visibleProjectsDeselected([id]));
  }

  function handleArchiveProject(id: Project['id']): void {
    setProjects((previous) =>
      previous.map((project) =>
        project.id === id
          ? { ...project, status: 'archived' }
          : project
      )
    );
    dispatch(visibleProjectsDeselected([id]));
  }

  function handleSaveProject(values: ProjectFormValues, projectId?: Project['id']): void {
    if (projectId !== undefined) {
      setProjects((previous) =>
        previous.map((project) =>
          project.id === projectId
            ? { ...project, ...values }
            : project
        )
      );
    } else {
      const newProject: Project = {
        ...values,
        id: crypto.randomUUID(),
        status: 'active',
        tasksCount: 0,
      };

      setProjects((previous) => [...previous, newProject]);
    }

    setEditor(null);
  }

  function handleCreateProject(): void {
    setEditor({
      mode: 'create'
    });
  }

  function handleEditProject(projectId: Project['id']): void {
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

  function handleArchiveAllSelectedProjects(ids: Project['id'][]) {
    setProjects((previous) =>
      previous.map((project) =>
        ids.includes(project.id)
          ? { ...project, status: 'archived' }
          : project
      )
    );
    dispatch(projectSelectionCleared());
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
      {(status === 'idle' || status === 'loading') && (
        <section className="request-state" role="status" aria-live="polite">
          <span className="request-state__spinner" aria-hidden="true" />
          <h2 className="request-state__title">Загружаем проекты…</h2>
          <p className="request-state__description">Подготавливаем ваше рабочее пространство.</p>
        </section>
      )}
      {status === 'error' && (
        <section className="request-state request-state--error" role="alert">
          <span className="request-state__icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6m0 4h.01" />
            </svg>
          </span>
          <h2 className="request-state__title">Не удалось загрузить проекты</h2>
          <p className="request-state__description">{loadError}</p>
          <div className="request-state__actions">
            <Button onClick={() => setReloadKey((previous) => previous + 1)}>
              Повторить
            </Button>
          </div>
        </section>
      )}
      { status === 'success' &&
        <ProjectsPage
          projects = {projects}
          editor= {editor}
          favoriteIds={favoriteIds}
          onCreate= {handleCreateProject}
          onEdit= {handleEditProject}
          onSave= {handleSaveProject}
          onCancel= {handleCancelProject}
          onDelete = {handleDeleteProject}
          onArchive = {handleArchiveProject}
          onToggleFavorite = {handleToggleFavorite}
          onArchiveAllSelected = {handleArchiveAllSelectedProjects}
        />
      }
    </PageLayout>
  );
}

export default App;


