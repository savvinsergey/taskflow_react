import Link from 'next/link';
export default function HomePage() {
  return <section className="hero">
    <div>
      <p className="page-heading__eyebrow">Рабочее пространство команды</p>
      <h1 className="hero__title">Ваши проекты.<br />Всё под контролем.</h1>
      <p className="hero__description">Находите нужный проект, следите за задачами и держите фокус на том, что важно.</p>
      <Link href="/projects" className="action-link">Открыть проекты <span aria-hidden="true">→</span></Link>
    </div>
    <aside className="hero__panel" aria-label="Возможности каталога">
      <h2 className="hero__panel-title">Порядок в каждом проекте</h2>
      {['Поиск и фильтрация по статусу', 'Выбор проектов для дальнейшей работы', 'Ссылки с сохранёнными фильтрами'].map(text => <p className="hero__item" key={text}><span className="hero__dot" aria-hidden="true" />{text}</p>)}
    </aside>
  </section>;
}
