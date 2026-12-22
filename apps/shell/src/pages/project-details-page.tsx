import { Link, useLoaderData, useRevalidator } from 'react-router';
import type { projectLoader } from '../loaders/project-loader';
import './project-pages.css';

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric',
});

export function ProjectDetailsPage() {
  const project = useLoaderData<typeof projectLoader>();
  const revalidator = useRevalidator();
  const isRefreshing = revalidator.state === 'loading';

  return (
    <section className="project-page" aria-labelledby="project-title">
      <div className="project-page__toolbar">
        <Link className="project-page__back" to="/analytics">
          <span aria-hidden="true">←</span> Вернуться к аналитике
        </Link>
        <button
          className="project-page__button"
          type="button"
          disabled={isRefreshing}
          aria-busy={isRefreshing}
          onClick={() => void revalidator.revalidate()}
        >
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7" />
          </svg>
          {isRefreshing ? 'Обновляем данные…' : 'Обновить'}
        </button>
      </div>
      <header className="project-page__heading">
        <h1 id="project-title">{project.name}</h1>
        <span className={`project-page__badge project-page__badge--${project.status}`}>
          {project.status === 'active' ? 'Активный' : 'В архиве'}
        </span>
      </header>
      <div className="project-page__grid">
        <article className="project-page__card">
          <h2>Описание проекта</h2>
          <p>{project.description || 'Описание пока не добавлено'}</p>
        </article>
        <aside className="project-page__card project-page__summary">
          <h2>Количество задач: {project.tasksCount}</h2>
          <dl>
            <div><dt>Создан</dt><dd><time dateTime={project.createdAt}>{dateFormat.format(new Date(project.createdAt))}</time></dd></div>
            <div><dt>Обновлён</dt><dd><time dateTime={project.updatedAt}>{dateFormat.format(new Date(project.updatedAt))}</time></dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
