import styles from './project-card.module.scss';
import type { Project } from '../../project';
import {Card} from "../../ui/Card/card";
import {ProjectStatusBadge} from "../ProjectStatusBadge/project-status-badge";
import {Button} from "../../ui/Button/button";

interface ProjectCardProps {
  project: Project;
  isFavorite: boolean;
  isSelected: boolean;
  onToggleSelection: (id: Project['id']) => void;
  onToggleFavorite: (id: Project['id']) => void;
  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;
  onEdit: (id: Project['id']) => void;
}

export function ProjectCard({ project, isFavorite, isSelected,
                              onDelete, onArchive, onEdit, onToggleSelection, onToggleFavorite }: ProjectCardProps) {
  return (
    <article className={styles.article} data-selected={isSelected}>
      <Card>
        <div className={styles.header}>
          <h3 className={styles.title}>{project.name}</h3>
          <ProjectStatusBadge status={project.status} />
          <button
            type="button"
            className={styles.favoriteButton}
            title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            aria-label={`Избранное: ${project.name}`}
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(project.id)}
          >
            <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 3 2.78 5.63L21 9.54l-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.93 1.06-6.2L3 9.54l6.22-.91L12 3Z" />
            </svg>
          </button>
        </div>
        <p className={styles.description}>{project.description || 'Описание пока не добавлено'}</p>
        <p className={styles.count}><strong>{project.tasksCount}</strong> задач</p>
        <div className={styles.actions}>
          <Button variant="primary" onClick={() => onEdit(project.id)}>Редактировать</Button>
          <Button variant="secondary" onClick={() => onArchive(project.id)}>Архивировать</Button>
          <Button variant="danger" onClick={() => onDelete(project.id)}>Удалить</Button>
        </div>
        <label className={styles.selectionLabel}>
          <input
            className={styles.selectionCheckbox}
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
