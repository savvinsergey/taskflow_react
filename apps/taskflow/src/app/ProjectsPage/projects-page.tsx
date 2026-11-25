import {ProjectCard} from "./ProjectCard/project-card";
import {Project} from "../project";

interface ProjectsPageProps {
  projects: Project[];
}

export function ProjectsPage({ projects }: ProjectsPageProps) {
  const activeProjects = projects.filter(
    (project) => project.status === 'active'
  )

  return (
    <div>
      <div>
        <p>Активных проектов: {activeProjects.length}</p>

        {activeProjects.length > 0 ? (
          activeProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <p>Активных проектов пока нет</p>
        )}
      </div>
    </div>
  );
}
