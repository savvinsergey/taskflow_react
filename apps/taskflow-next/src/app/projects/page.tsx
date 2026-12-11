import {projects} from "@/app/projects.mock";
import {ProjectsCatalog} from "@/components/projects-catalog";
import {Suspense} from "react";

export default function ProjectsPage() {
  return <>
    <header className="page-heading">
      <p className="page-heading__eyebrow">Рабочее пространство</p>
      <h1 className="page-heading__title">Проекты</h1>
      <p className="page-heading__description">Все инициативы команды в одном месте. Найдите нужное и продолжайте работу.</p>
    </header>
    <Suspense fallback={<p className="empty-state" role="status">Загружаем каталог…</p>}>
      <ProjectsCatalog projects={projects} />
    </Suspense>
  </>
}
