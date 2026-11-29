import type { ComponentPropsWithoutRef } from 'react';
import style from './button.module.scss';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
};

export function Button(
  { variant = 'primary',
    type = 'button',
    className = '',
    ...props
  }: ButtonProps) {
  const variantClassName = style[`btn-${variant}`];

  return <button
    className={`${style.btn} ${variantClassName} ${className}`}
    type={type}
    {...props}
  />;
}
