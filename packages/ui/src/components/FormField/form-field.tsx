import { useId, type AriaAttributes, type ReactNode } from 'react';
import styles from './form-field.module.css';

type FieldAriaProps = Pick<
  AriaAttributes,
  'aria-invalid' | 'aria-describedby'
>;

export interface FieldControlProps extends FieldAriaProps {
  id: string;
  required?: boolean;
}

export interface FormFieldProps extends FieldAriaProps {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (props: FieldControlProps) => ReactNode;
}

export function FormField({
  id, label, hint, error, required, children,
  'aria-invalid': invalid,
  'aria-describedby': describedBy,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const descriptionIds = [describedBy, hintId, errorId].filter(Boolean).join(' ');

  return (
    <div className={styles.field}>
      <label htmlFor={fieldId} className={styles.label}>
        {label}
        {required && <span aria-hidden="true" className={styles.required}> *</span>}
      </label>
      {children({
        id: fieldId,
        required,
        'aria-invalid': error ? true : invalid,
        'aria-describedby': descriptionIds || undefined,
      })}
      {hint && <small id={hintId} className={styles.hint}>{hint}</small>}
      {error && <span id={errorId} className={styles.error} role="alert">{error}</span>}
    </div>
  );
}
