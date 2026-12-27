import type { ComponentPropsWithoutRef } from 'react';
import './button.css';
type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonProps = ComponentPropsWithoutRef<'button'> & {
    variant?: ButtonVariant;
};
export declare function Button({ variant, type, className, ...props }: ButtonProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=button.spec.d.ts.map