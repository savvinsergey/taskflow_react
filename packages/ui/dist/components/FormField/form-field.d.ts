import { type AriaAttributes, type ReactNode } from 'react';
type FieldAriaProps = Pick<AriaAttributes, 'aria-invalid' | 'aria-describedby'>;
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
export declare function FormField({ id, label, hint, error, required, children, 'aria-invalid': invalid, 'aria-describedby': describedBy, }: FormFieldProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=form-field.d.ts.map