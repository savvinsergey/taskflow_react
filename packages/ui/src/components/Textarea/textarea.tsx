import type { ComponentPropsWithRef } from 'react';
import styles from './textarea.module.css';

export type TextareaProps = ComponentPropsWithRef<'textarea'>;

export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      rows={rows}
      className={[styles.textarea, className].filter(Boolean).join(' ')}
    />
  );
}
