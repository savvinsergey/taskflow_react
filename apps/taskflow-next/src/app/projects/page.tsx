import {ProjectsCatalog} from "@/components/projects-catalog";
import {Suspense} from "react";
import {getProjects} from "@/lib/projects-api";

interface ProjectsPageProps {
  searchParams: Promise<{
    search?: string | string[];
    sort?: 'asc' | 'desc';
    status?: 'active' | 'archived' | 'all';
  }>;
}

export default async function ProjectsPage({
 searchParams,
}: ProjectsPageProps) {
  const query = await searchParams;
  const search =
    typeof query.search === 'string'
    ? query.search.trim()
    : '';
  const sort = query.sort === 'desc' ? 'desc' : 'asc';;
  const status =
    query.status === 'active' || query.status === 'archived'
      ? query.status
      : undefined;

  const projects = await getProjects({search, sort, status});

  return <>
    <header className="page-heading">
      <p className="page-heading__eyebrow">Рабочее пространство</p>
      <h1 className="page-heading__title">Проекты</h1>
      <p className="page-heading__description">Все инициативы команды в одном месте. Найдите нужное и продолжайте работу.</p>
    </header>
    <Suspense fallback={<p className="empty-state" role="status">Загружаем каталог…</p>}>
      <ProjectsCatalog projects={projects || []} />
    </Suspense>
  </>
}
