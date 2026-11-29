import styles from './project-card.module.scss';
import type { Project } from '../../project';
import {Card} from "../../ui/Card/card";
import {ProjectStatusBadge} from "../ProjectStatusBadge/project-status-badge";
import {Button} from "../../ui/Button/button";

interface ProjectCardProps {
  project: Project;
  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;
  onEdit: (id: Project['id']) => void;
}

export function ProjectCard({ project, onDelete, onArchive, onEdit }: ProjectCardProps) {
  return (
    <article className={styles.article}>
      <Card>
        <div className={styles.header}>
          <h3 className={styles.title}>{project.name}</h3>
          <ProjectStatusBadge status={project.status} />
        </div>
        <p className={styles.description}>{project.description || 'Описание пока не добавлено'}</p>
        <p className={styles.count}><strong>{project.tasksCount}</strong> задач</p>
        <div className={styles.actions}>
          <Button variant="primary" onClick={() => onEdit(project.id)}>Редактировать</Button>
          <Button variant="secondary" onClick={() => onArchive(project.id)}>Архивировать</Button>
          <Button variant="danger" onClick={() => onDelete(project.id)}>Удалить</Button>
        </div>
      </Card>
    </article>
  );
}
