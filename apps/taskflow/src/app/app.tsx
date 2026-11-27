// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {projects as initialProjects } from "./projects.mock";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Button} from "./ui/Button/button";
import {Project} from "./project";
import {useState} from "react";

export function App() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  function handleCreateProject(): void {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: 'Новый проект',
      description: 'Создан через кнопку',
      status: 'active',
      tasksCount: 0,
    };

    setProjects((previous) => [...previous, newProject]);
  }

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

  return (
    <PageLayout
      title = 'TackFlow'
      subtitle = "Управление проектами"
      actions = {
        <Button onClick={handleCreateProject}>Создать проект</Button>
      }>
      <ProjectsPage
        projects = {projects}
        onDelete = {handleDeleteProject}
        onArchive = {handleArchiveProject}
      />
    </PageLayout>
  );
}

export default App;


