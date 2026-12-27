import type { ComponentPropsWithoutRef } from 'react';
import styles from './badge.module.css';

export type BadgeVariant =
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export type BadgeSize = 'sm' | 'md';

export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
};

export function Badge(
  { variant = 'neutral',
    size = 'md',
    dot = false,
    className = '',
    ...props
  }: BadgeProps) {
  const badgeClassName = [
    styles.badge,
    styles[variant],
    styles[size],
    dot && styles.withDot,
    className,
  ].filter(Boolean).join(' ');

  return <span {...props} className={badgeClassName} />;
}
