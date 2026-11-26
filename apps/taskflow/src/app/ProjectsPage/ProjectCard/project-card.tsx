import type { Project } from '../../project';
import {Card} from "../../ui/Card/card";
import {ProjectStatusBadge} from "../ProjectStatusBadge/project-status-badge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article>
      <Card>
        <h3>{project.name}</h3>

        <ProjectStatusBadge status={project.status}/>

        <div>{project.description}</div>
        <div>Задач: {project.tasksCount}</div>
      </Card>
    </article>
  );
}
