// Uncomment this line to use CSS modules
// import styles from './app.module.scss';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {projects as initialProjects } from "./projects.mock";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Project} from "./project";
import {useEffect, useState} from "react";
import {ProjectFormValues} from "./ProjectsPage/ProjectForm/project-form";
import {Button} from "./ui/Button/button";

export type EditorState =
  | { mode: 'create' }
  | { mode: 'edit'; projectId: Project['id'] }
  | null;

type Theme = 'light' | 'dark';

export function App() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [favoriteIds, setFavoriteIds] = useState<Project['id'][]>([]);
  const [editor, setEditor] = useState<EditorState>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('taskflow-theme') === 'dark'
        ? 'dark'
        : 'light';
    } catch {
      return 'light';
    }
  });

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
  }

  function handleArchiveProject(id: Project['id']): void {
    setProjects((previous) =>
      previous.map((project) =>
        project.id === id
          ? { ...project, status: 'archived' }
          : project
      )
    );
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
    setTheme((previous) => (previous === 'light' ? 'dark' : 'light'));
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
      />
    </PageLayout>
  );
}

export default App;


