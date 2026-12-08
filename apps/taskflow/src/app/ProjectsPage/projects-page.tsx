import './projects-page.css';
import {ProjectCard} from "./ProjectCard/project-card";
import {Project} from "../project";
import {ProjectForm} from "./ProjectForm/project-form";
import {EditorState} from "../app";
import {Button} from "../ui/Button/button";
import {useState} from "react";
import {useDebouncedValue} from "../hooks/user-debounced-value";
import {selectSelectedCount, selectSelectedIds, selectSelectedIdsSet} from "../store/project-selection-selectors";
import {
  projectSelectionCleared,
  projectSelectionToggled, visibleProjectsDeselected,
  visibleProjectsSelected
} from "../store/project-selection-slice";
import {useAppDispatch, useAppSelector} from "../store/hooks";
import {ProjectFormValues} from "./ProjectForm/project-form.schema";
import {ProjectSaveResult} from "../project-save-result";

interface ProjectsPageProps {
  projects: Project[];
  editor: EditorState;
  favoriteIds: Project['id'][];

  archivingIds: Project['id'][];
  deletingId: Project['id'] | undefined;
  isSubmitting: boolean;
  saveError: string | null;

  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;
  onArchiveAllSelected: (ids: Project['id'][]) => void;

  onSave: (values: ProjectFormValues, id?: Project['id']) => Promise<ProjectSaveResult>;
  onCreate: () => void;
  onEdit: (id: Project['id']) => void;
  onCancel: () => void;
  onToggleFavorite: (id: Project['id']) => void;
}

type SortOrder = 'asc' | 'desc';

export function ProjectsPage({ projects, editor, favoriteIds, isSubmitting, saveError, archivingIds, deletingId,
                               onDelete, onArchive, onSave, onCreate, onEdit, onCancel, onToggleFavorite, onArchiveAllSelected }: ProjectsPageProps) {
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const debouncedSearch = useDebouncedValue(search, 300);

  const selectedIdsSet = useAppSelector(selectSelectedIdsSet);
  const selectedIds = useAppSelector(selectSelectedIds)
  const selectedCount = useAppSelector(selectSelectedCount);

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

  const favoriteFilteredProjects = activeProjects.filter(
    (project) => !onlyFavorites || favoriteIds.includes(project.id)
  );

  const visibleProjects = favoriteFilteredProjects
    .filter((project) =>
        project.name.toLowerCase().includes(normalizedSearch)
    )
    .sort(
      (a, b) =>
        sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
    );

  const allVisibleSelected =
    visibleProjects.length > 0 &&
    visibleProjects.every((project) =>
      selectedIdsSet.has(project.id)
    );

  const selectProjectOutsideVisible =
    selectedIds.length > 0 &&
    !selectedIds.every(id =>
      visibleProjects.some(project => project.id === id)
    )

  const handleToggleSelection = (projectId: string) => {
    dispatch(projectSelectionToggled(projectId));
  }

  const handleSelectAll = () => {
    const allVisibleProjectsIds = visibleProjects
      .map((project) => project.id);

    dispatch(
      allVisibleSelected
        ? visibleProjectsDeselected(allVisibleProjectsIds)
        : visibleProjectsSelected(allVisibleProjectsIds)
    )
  }

  return (
    <div className="projects-page">
      {
        editor !== null
        && <ProjectForm
            key={editor.mode === 'edit' ? editor.projectId : 'create'}
            initialValues={initialFormValues}
            submitLabel={submitLabel}
            isSubmitting={isSubmitting}
            saveError={saveError}
            onSubmit={(values) =>
              onSave(
                values,
                editor.mode === 'edit' ? editor.projectId : undefined
              )
            }
            onCancel={onCancel}/>
      }

      <div className="projects-page__toolbar">
      {
        editor === null &&
        <Button type="button" variant="primary"
                onClick={onCreate}>
            Создать проект
        </Button>
      }

      {
        <p className="projects-page__summary">
          {normalizedSearch || onlyFavorites
            ? `Найдено: ${visibleProjects.length}`
            : `Активных проектов: ${activeProjects.length}`}
        </p>
      }
      </div>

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
        <div className="projects-page__sort-field">
          <label htmlFor="project-sort" className="projects-page__label">Сортировка</label>
          <select
            id="project-sort"
            className="projects-page__select"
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
        <div className="projects-page__favorites-row">
          <label htmlFor="only-favorites" className="projects-page__checkbox-label">
            <input
              id="only-favorites"
              className="projects-page__checkbox"
              type="checkbox"
              checked={onlyFavorites}
              onChange={(event) => setOnlyFavorites(event.target.checked)}
            />
            <span>Только избранные</span>
          </label>
        </div>
      </div>

      <div className="projects-page__selection" role="group" aria-label="Массовые действия">
        <div className="projects-page__selection-controls">
          <span className="projects-page__selection-count" aria-live="polite">Выбрано: {selectedCount}</span>
          <Button variant="secondary"
                  disabled={visibleProjects.length === 0}
                  onClick={handleSelectAll}>
            {allVisibleSelected ? 'Снять выбор с видимых' : 'Выбрать все видимые'}
          </Button>
          {selectProjectOutsideVisible && (
            <Button variant="secondary"
                    onClick={() => dispatch(projectSelectionCleared())}>
              Очистить весь выбор
            </Button>
          )}
        </div>
        <div className="projects-page__selection-actions">
          <Button variant="primary"
                  aria-label="Архивировать выбранные"
                  disabled={selectedCount === 0 || archivingIds.some(id => selectedIds.includes(id))}
                  onClick={() => onArchiveAllSelected(selectedIds)}>
            Архивировать выбранные
          </Button>
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <div className="projects-page__grid">{visibleProjects.map((project) => (
          <ProjectCard key={project.id}
                       project={project}
                       isBusy={project.id === deletingId || archivingIds.includes(project.id)}
                       isSelected={selectedIdsSet.has(project.id)}
                       isFavorite={favoriteIds.includes(project.id)}
                       onToggleSelection={handleToggleSelection}
                       onToggleFavorite={onToggleFavorite}
                       onDelete={onDelete}
                       onArchive={onArchive}
                       onEdit={onEdit}
          />
        ))}</div>
      ) : (
        <p className="projects-page__empty">
          {activeProjects.length === 0
            ? 'Активных проектов пока нет'
            : onlyFavorites && favoriteFilteredProjects.length === 0
              ? 'В избранном пока нет активных проектов'
              : 'По вашему запросу ничего не найдено'}
        </p>
      )}

    </div>
  );
}
