import type { Project } from '@taskflow/contracts';
import './project-status-badge.css';

interface ProjectStatusBadgeProps {
  status: Project['status'];
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const statusClassName =
    status === 'active'
      ? 'project-status-badge--active'
      : 'project-status-badge--archived';

  const label = status === 'active' ? 'Активный' : 'Архивный';

  return (
    <span className={`project-status-badge ${statusClassName}`}>
      {label}
    </span>
  );
}
