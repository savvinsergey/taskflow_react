import {memo} from "react";
import {
  ProjectStatusBadge,
  type Project,
} from '../../../entities/project';
import './project-card.css';
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@taskflow/ui';

interface ProjectCardProps {
  project: Project;
  isFavorite: boolean;
  isSelected: boolean;
  isBusy: boolean;
  onToggleSelection: (id: Project['id']) => void;
  onToggleFavorite: (id: Project['id']) => void;
  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;
  onRestore: (id: Project['id'], version: Project['version']) => void;
  onEdit: (project: Project) => void;
}

export const ProjectCard = memo(
  function ProjectCard({ project, isFavorite, isSelected, isBusy,
                              onDelete, onArchive, onRestore, onEdit, onToggleSelection, onToggleFavorite }: ProjectCardProps) {
    return (
      <article className={`project-card${isSelected ? ' project-card--selected' : ''}${isBusy ? ' project-card--busy' : ''}`} aria-busy={isBusy}>
        <Card className="project-card__container">
          <CardHeader>
            <h3 className="project-card__title">
              {project.name}
            </h3>

            <ProjectStatusBadge status={project.status} />

            <button
              type="button"
              className={`project-card__favorite-button${isFavorite ? ' project-card__favorite-button--active' : ''}`}
              title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
              aria-label={`Избранное: ${project.name}`}
              aria-pressed={isFavorite}
              onClick={() => onToggleFavorite(project.id)}>
              <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3 2.78 5.63L21 9.54l-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.93 1.06-6.2L3 9.54l6.22-.91L12 3Z" />
              </svg>
            </button>
          </CardHeader>

          <CardContent>
            <p className="project-card__description">
              {project.description || 'Описание пока не добавлено'}
            </p>

            <p className="project-card__count">
              <strong>{project.tasksCount}</strong> задач
            </p>

            {isBusy && (
              <p className="project-card__operation" role="status">
                <span className="project-card__spinner" aria-hidden="true" />
                Выполняем действие…
              </p>
            )}
          </CardContent>

          <CardFooter className="project-card__actions">
            <Button variant="primary"
                    disabled={isBusy}
                    onClick={() => onEdit(project)}>Редактировать</Button>
            {
              project.status === 'active'
                ? <Button variant="secondary"
                          disabled={isBusy}
                          onClick={() => onArchive(project.id)}>
                  Архивировать
                </Button>
                : <Button variant="secondary"
                          disabled={isBusy}
                          onClick={() => onRestore(project.id, project.version)}>
                  Восстановить
                </Button>
            }

            <Button variant="danger"
                    disabled={isBusy}
                    onClick={() => onDelete(project.id)}>Удалить</Button>
          </CardFooter>

          <label className="project-card__selection-label">
            <input
              className="project-card__selection-checkbox"
              type="checkbox"
              aria-label={`Выбрать проект: ${project.name}`}
              checked={isSelected}
              onChange={() => onToggleSelection(project.id)}
            />
            <span>{isSelected ? 'Проект выбран' : 'Выбрать проект'}</span>
          </label>
        </Card>
      </article>
    );
  }
)
