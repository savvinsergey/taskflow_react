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

  return <article>
    <h1>{project.name}</h1>
    <p>{project.description}</p>
    <p>Статус: {project.status}</p>
  </article>
}
