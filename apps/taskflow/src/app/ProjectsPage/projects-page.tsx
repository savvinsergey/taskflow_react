import {ProjectCard} from "./ProjectCard/project-card";
import {Project} from "../project";

interface ProjectsPageProps {
  projects: Project[];
  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;
}

export function ProjectsPage({ projects, onDelete, onArchive }: ProjectsPageProps) {
  const activeProjects = projects.filter(
    (project) => project.status === 'active'
  )

  return (
    <div>
      <p>Активных проектов: {activeProjects.length}</p>

      {activeProjects.length > 0 ? (
        activeProjects.map((project) => (
          <ProjectCard key={project.id}
                       project={project}
                       onDelete={onDelete}
                       onArchive={onArchive}
          />
        ))
      ) : (
        <p>Активных проектов пока нет</p>
      )}
    </div>
  );
}
