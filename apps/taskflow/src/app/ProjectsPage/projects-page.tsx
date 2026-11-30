import styles from './projects-page.module.scss';
import {ProjectCard} from "./ProjectCard/project-card";
import {Project} from "../project";
import {ProjectForm, ProjectFormValues} from "./ProjectForm/project-form";
import {EditorState} from "../app";
import {Button} from "../ui/Button/button";
import {useState} from "react";
import {useDebouncedValue} from "../hooks/user-debounced-value";

interface ProjectsPageProps {
  projects: Project[];
  editor: EditorState;

  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;

  onSave: (values: ProjectFormValues, id?: Project['id']) => void;
  onCreate: () => void;
  onEdit: (id: Project['id']) => void;
  onCancel: () => void
}

type SortOrder = 'asc' | 'desc';

export function ProjectsPage({ projects, editor,
                               onDelete, onArchive, onSave, onCreate, onEdit, onCancel }: ProjectsPageProps) {
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const debouncedSearch = useDebouncedValue(search, 300);

  const initialFormValues = editor?.mode === 'edit'
    ? projects.find(({ id }) => id === editor.projectId)
    : undefined;

  const submitLabel = editor?.mode === 'edit'
    ? 'Сохранить' : 'Создать'

  const normalizedSearch = debouncedSearch.trim().toLowerCase();

  const activeProjects = projects
    .filter(
      (project) => project.status === 'active'
    );
  const visibleProjects = activeProjects
    .filter((project) =>
        project.name.toLowerCase().includes(normalizedSearch)
    )
    .sort(
      (a, b) =>
        sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
    );

  return (
    <div className={styles.page}>
      {
        editor !== null
        && <ProjectForm
            key={editor.mode === 'edit' ? editor.projectId : 'create'}
            initialValues={initialFormValues}
            submitLabel={submitLabel}
            onSubmit={
              (values) =>
                onSave(
                  values,
                  editor.mode === 'edit' ? editor.projectId : undefined
                )
            }
            onCancel={onCancel}/>
      }

      <div className={styles.toolbar}>
      {
        editor === null &&
        <Button type="button" variant="primary"
                onClick={onCreate}>
            Создать проект
        </Button>
      }

      {
        <p className={styles.summary}>
          {normalizedSearch
            ? `Найдено: ${visibleProjects.length}`
            : `Активных проектов: ${activeProjects.length}`}
        </p>
      }
      </div>

      <div className={styles.filters}>
        <div className={styles.searchField}>
        <label htmlFor="project-search" className={styles.label}>
          Поиск проектов
        </label>
        <input
          id="project-search"
          type="search"
          placeholder="Найти по названию"
          className={styles.input}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        </div>
        <div className={styles.sortField}>
        <label htmlFor="project-sort" className={styles.label}>Сортировка</label>
        <select
          id="project-sort"
          className={styles.select}
          value={sortOrder}
          onChange={(event) => {
            const value = event.target.value;

            if (value === 'asc' || value === 'desc') {
              setSortOrder(value);
            }
          }}
        >
          <option value="asc">По возрастанию</option>
          <option value="desc">По убыванию</option>
        </select>
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <div className={styles.grid}>{visibleProjects.map((project) => (
          <ProjectCard key={project.id}
                       project={project}
                       onDelete={onDelete}
                       onArchive={onArchive}
                       onEdit={onEdit}
          />
        ))}</div>
      ) : (
        <p className={styles.empty}>
          {activeProjects.length === 0
            ? 'Активных проектов пока нет. Создайте первый проект, чтобы начать.'
            : 'По вашему запросу ничего не найдено'}
        </p>
      )}

    </div>
  );
}
