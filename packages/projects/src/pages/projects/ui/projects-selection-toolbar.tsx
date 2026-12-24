import {Button} from "../../../shared/ui/Button";


interface ProjectsSelectionToolbarProps {
  selectedCount: number;
  hasVisibleProjects: boolean;
  allVisibleSelected: boolean;
  hasHiddenSelection: boolean;
  canArchive: boolean;
  onToggleAllVisible: () => void;
  onClearSelection: () => void;
  onArchiveSelected: () => void;
}

export function ProjectsSelectionToolbar({ selectedCount, hasVisibleProjects, allVisibleSelected, canArchive, hasHiddenSelection,
                                           onToggleAllVisible, onClearSelection, onArchiveSelected}: ProjectsSelectionToolbarProps) {
  return (
    <div className="projects-page__selection" role="group" aria-label="Массовые действия">
      <div className="projects-page__selection-controls">
              <span className="projects-page__selection-count" aria-live="polite">
                Выбрано: {selectedCount}
              </span>
        <Button variant="secondary"
                disabled={!hasVisibleProjects}
                onClick={onToggleAllVisible}>
          {allVisibleSelected ? 'Снять выбор с видимых' : 'Выбрать все видимые'}
        </Button>
        {hasHiddenSelection && (
          <Button variant="secondary"
                  onClick={onClearSelection}>
            Очистить весь выбор
          </Button>
        )}
      </div>
      <div className="projects-page__selection-actions">
        <Button variant="primary"
                aria-label="Архивировать выбранные"
                disabled={!canArchive}
                onClick={onArchiveSelected}>
          Архивировать выбранные
        </Button>
      </div>
    </div>
  )
}
