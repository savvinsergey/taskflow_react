import Link from 'next/link';
export default function ProjectNotFound() {
  return <section className="not-found">
    <p className="not-found__code">404</p>
    <h1 className="not-found__title">Страница не найдена</h1>
    <p className="not-found__description">Возможно, ссылка устарела или проект больше не существует.</p>
    <Link href="/projects" className="action-link">Вернуться к проектам</Link>
  </section>;
}
