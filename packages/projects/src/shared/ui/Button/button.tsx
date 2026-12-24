import type { ComponentPropsWithoutRef } from 'react';
import './button.css';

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
  const variantClassName = `button--${variant}`;

  return <button
    className={`button ${variantClassName} ${className}`}
    type={type}
    {...props}
  />;
}
