'use client';

import type { Project } from '@/app/project';
import {useState} from "react";
import Link from "next/link";

type ProjectsCatalogProps = {
  projects: Project[];
}

export function ProjectsCatalog({ projects }: ProjectsCatalogProps) {
  const [search, setSearch] = useState('');
  const normalizedSearch = search.trim().toLowerCase();

  const visibleProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(normalizedSearch)
  );

  return (
    <div className="projects-page">
      <div className="projects-page__filters">
        <div className="projects-page__search-field">
          <label htmlFor="project-search" className="projects-page__label">
            Поиск проектов
          </label>
          <input
            id="project-search"
            type="search"
            placeholder="Найти по названию"
            className="projects-page__input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      {visibleProjects.length > 0 ? (
        visibleProjects.map((project) => (
          <article key={project.id}>
            <h2>
              <Link href={`/projects/${project.id}`}>
                {project.name}
              </Link>
            </h2>
            <p>{project.description}</p>
            <p>Статус: {project.status}</p>
          </article>
        ))
      ) : (
        <p>Проекты не найдены</p>
      )}
    </div>
  );
}
