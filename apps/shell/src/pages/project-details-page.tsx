import type {projectLoader} from "../loaders/project-loader";
import {Link, useLoaderData, useRevalidator} from "react-router";

export function ProjectDetailsPage() {
  const project = useLoaderData<typeof projectLoader>();
  const revalidator = useRevalidator();
  const isRefreshing = revalidator.state === 'loading';

  return <div>
    <h1>{project.name}</h1>
    <div>{project.description}</div>
    <div>{project.status}</div>
    <div>Количество задач: {project.tasksCount}</div>
    <Link to='/analytics'>Вернуться к аналитике</Link>

    <button
      type="button"
      disabled={isRefreshing}
      onClick={() => void revalidator.revalidate()}
    >
      {isRefreshing ? 'Обновляем данные...' : 'Обновить'}
    </button>
  </div>;
}
