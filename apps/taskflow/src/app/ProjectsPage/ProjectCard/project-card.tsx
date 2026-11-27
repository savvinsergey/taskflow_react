import type { Project } from '../../project';
import {Card} from "../../ui/Card/card";
import {ProjectStatusBadge} from "../ProjectStatusBadge/project-status-badge";
import {Button} from "../../ui/Button/button";

interface ProjectCardProps {
  project: Project;
  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;
}

export function ProjectCard({ project, onDelete, onArchive }: ProjectCardProps) {
  return (
    <article>
      <Card>
        <h3>{project.name}</h3>

        <ProjectStatusBadge status={project.status}/>

        <br/>

        <Button variant="danger" onClick={() => onDelete(project.id)}>Удалить</Button>
        <Button variant="secondary" onClick={() => onArchive(project.id)}>Архивировать</Button>

        <div>{project.description}</div>
        <div>Задач: {project.tasksCount}</div>
      </Card>
    </article>
  );
}
