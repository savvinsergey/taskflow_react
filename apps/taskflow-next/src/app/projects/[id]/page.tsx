import Link from 'next/link';
import {projects} from "@/app/projects.mock";
import {notFound} from "next/navigation";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = projects
    .find(({ id: projectId }) => projectId === id);

  if (!project) {
    notFound();
  }

  return <article className="project-details">
    <Link href="/projects" className="project-details__back">← Все проекты</Link>
    <div className="project-details__panel">
      <span className={`project-status project-status--${project.status}`}>{project.status === 'active' ? 'Активный' : 'Архивный'}</span>
      <h1 className="project-details__title">{project.name}</h1>
      <p className="project-details__description">{project.description || 'Описание пока не добавлено'}</p>
      <div className="project-details__stats">
        <p className="project-details__count">{project.tasksCount}</p>
        <p className="project-details__label">Задач в проекте</p>
      </div>
    </div>
  </article>;
}
