import './projects-page.css';
import {ProjectCard} from "../../../widgets/project-card";
import {ProjectForm} from "../../../features/project-editor";
import { Button } from '@taskflow/ui';
import {useProjectsPage} from "../model/hooks/use-projects-page";

import { ProjectsFilters } from './projects-filters';
import {ProjectsSelectionToolbar} from "./projects-selection-toolbar";
import {ProjectsGrid} from "./projects-grid";
import {memo} from "react";

export const ProjectsPage = memo(
  function ProjectsPage() {
    const {
      query,
      editor,
      favorites,
      filters,
      actions,
      selection,
    } = useProjectsPage()

    return (
      <div className="projects-page">
        {query.isLoading && (
          <section className="request-state" role="status" aria-live="polite">
            <span className="request-state__spinner" aria-hidden="true" />
            <h2 className="request-state__title">Загружаем проекты…</h2>
            <p className="request-state__description">Подготавливаем ваше рабочее пространство.</p>
          </section>
        )}
        {query.isFetching && !query.isLoading && (
          <p className="app-notice app-notice--updating" role="status">
            <span className="app-notice__spinner" aria-hidden="true" />
            Обновляем список…
          </p>
        )}
        {actions.actionError && (
          <p className="app-notice app-notice--error" role="alert">
            {actions.actionError}
          </p>
        )}
        {query.isError && (
          <section className="request-state request-state--error" role="alert">
            <span className="request-state__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v6m0 4h.01" />
              </svg>
            </span>
            <h2 className="request-state__title">Не удалось загрузить проекты</h2>
            <div className="request-state__actions">
              <Button disabled={query.isFetching}
                      onClick={() => query.refetch()}>
                Повторить
              </Button>
            </div>
          </section>
        )}
        {query.hasData && (
          <>
            {
              editor.editor !== null
              && <ProjectForm
                  key={editor.editor.mode === 'edit' ? editor.editor.project.id : 'create'}
                  initialValues={editor.initialFormValues}
                  submitLabel={editor.submitLabel}
                  isSubmitting={editor.isSubmitting}
                  conflictProject={editor.conflictProject}
                  onAcceptServerVersion={editor.acceptServerVersion}
                  saveError={editor.saveError}
                  onSubmit={editor.save}
                  onCancel={editor.close}/>
            }

            <div className="projects-page__toolbar">
              {
                editor.editor === null &&
                  <Button type="button" variant="primary"
                          onClick={editor.openCreate}>
                      Создать проект
                  </Button>
              }

              {
                <p className="projects-page__summary">
                  {filters.summary}
                </p>
              }
            </div>

            <ProjectsFilters filters={filters} />

            <ProjectsSelectionToolbar
              selectedCount={selection.selectedCount}
              hasVisibleProjects={!filters.isSearchPending && filters.visibleProjects.length > 0}
              allVisibleSelected={selection.allVisibleSelected}
              hasHiddenSelection={selection.hasHiddenSelection}
              canArchive={selection.selectedActiveIds.length > 0 && !actions.isActionPending}
              onToggleAllVisible={selection.toggleAllVisible}
              onClearSelection={selection.clearSelection}
              onArchiveSelected={() => actions.archiveProjects(selection.selectedActiveIds)}
            />

            <div
              aria-busy={filters.isSearchPending}
              style={{
                opacity: filters.isSearchPending ? 0.6 : 1,
                transition: 'opacity 150ms',
              }}
            >
              <ProjectsGrid
                projects={filters.visibleProjects}
                emptyMessage={filters.emptyMessage}
                renderProject={(project) => (
                  <ProjectCard
                    project={project}
                    isBusy={actions.isProjectBusy(project.id)}
                    isSelected={selection.selectedIdsSet.has(project.id)}
                    isFavorite={favorites.isFavorite(project.id)}
                    onToggleSelection={selection.toggleSelection}
                    onToggleFavorite={favorites.toggleFavorite}
                    onDelete={actions.deleteProject}
                    onArchive={actions.archiveProject}
                    onRestore={actions.restoreProject}
                    onEdit={editor.openEdit}
                  />
                )}
              />
            </div>
          </>
        )}
      </div>
    );
  }
)
