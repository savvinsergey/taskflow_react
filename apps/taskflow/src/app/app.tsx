// Uncomment this line to use CSS modules
// import styles from './app.module.scss';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {projects as initialProjects } from "./projects.mock";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Project} from "./project";
import {useEffect, useState} from "react";
import {ProjectFormValues} from "./ProjectsPage/ProjectForm/project-form";
import {Button} from "./ui/Button/button";
import {useAppDispatch, useAppSelector} from "./store/hooks";
import {themeToggled} from "./store/settings-slice";
import {projectSelectionCleared, visibleProjectsDeselected} from "./store/project-selection-slice";

export type EditorState =
  | { mode: 'create' }
  | { mode: 'edit'; projectId: Project['id'] }
  | null;

export function App() {
  const theme = useAppSelector((state) => state.settings.theme);
  const dispatch = useAppDispatch();

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [favoriteIds, setFavoriteIds] = useState<Project['id'][]>([]);
  const [editor, setEditor] = useState<EditorState>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('taskflow-theme', theme);
    } catch {
      console.error('Не удалось сменить тему')
    }
  }, [theme])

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
    </PageLayout>
  );
}

export default App;


