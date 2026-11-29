// Uncomment this line to use CSS modules
// import styles from './app.module.scss';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {projects as initialProjects } from "./projects.mock";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Project} from "./project";
import {useState} from "react";
import {ProjectFormValues} from "./ProjectsPage/ProjectForm/project-form";

export type EditorState =
  | { mode: 'create' }
  | { mode: 'edit'; projectId: Project['id'] }
  | null;

export function App() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [editor, setEditor] = useState<EditorState>(null);

  function handleDeleteProject(id: Project['id']): void {
    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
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

  return (
    <PageLayout
      title = 'TaskFlow'
      subtitle = "Управление проектами">
      <ProjectsPage
        projects = {projects}
        editor={editor}
        onCreate={handleCreateProject}
        onEdit={handleEditProject}
        onSave={handleSaveProject}
        onCancel={handleCancelProject}
        onDelete = {handleDeleteProject}
        onArchive = {handleArchiveProject}
      />
    </PageLayout>
  );
}

export default App;


