import type { ComponentPropsWithoutRef } from 'react';
import styles from './button.module.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export function Button(
  { variant = 'primary',
    type = 'button',
    size = 'md',
    loading = false,
    disabled,
    className = '',
    ...props
  }: ButtonProps) {
  const buttonClassName = [
    styles.button,
    styles[variant],
    styles[size],
    className,
  ].filter(Boolean).join(' ');

  return <button
    {...props}
    className={buttonClassName}
    aria-busy={loading}
    type={type}
    disabled={disabled || loading}
  >
    {props.children}
    {loading && <span className={styles.spinner} aria-hidden="true" />}
  </button>;
}
