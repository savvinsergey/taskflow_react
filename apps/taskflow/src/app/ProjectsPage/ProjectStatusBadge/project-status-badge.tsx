import type { Project } from '../../project';
import styles from './project-status-badge.module.scss';

interface ProjectStatusBadgeProps {
  status: Project['status'];
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const statusClassName =
    status === 'active'
      ? styles.badgeItem_active
      : styles.badgeItem_archive;

  const label = status === 'active' ? 'Активный' : 'Архивный';

  return (
    <span className={`${styles.badge} ${statusClassName}`}>
      {label}
    </span>
  );
}
