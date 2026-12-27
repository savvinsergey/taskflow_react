import type { Project } from 'contracts';
import { Badge, type BadgeVariant } from '@taskflow/ui';

interface ProjectStatusBadgeProps {
  status: Project['status'];
}

const statusConfig = {
  active: {
    variant: 'success',
    label: 'Активный',
  },
  archived: {
    variant: 'neutral',
    label: 'Архивный',
  },
} satisfies Record<
  Project['status'],
  {
    variant: BadgeVariant;
    label: string;
  }
>;

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const { variant, label } = statusConfig[status];
  return <Badge variant={variant} size="sm" dot>{label}</Badge>
}
