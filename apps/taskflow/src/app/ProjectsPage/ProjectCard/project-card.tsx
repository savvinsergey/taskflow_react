import type { Project } from '../../project';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article>
      <h3>{project.name}</h3>

      <p>{project.status === 'active' ? 'Активный' : 'Архивный'}</p>

      <div>{project.description}</div>
      <div>Задач: {project.tasksCount}</div>
    </article>
  );
}
