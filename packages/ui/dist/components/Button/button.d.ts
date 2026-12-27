import type { ComponentPropsWithoutRef } from 'react';
export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
};
export declare function Button({ variant, type, size, loading, disabled, className, ...props }: ButtonProps): import("react").JSX.Element;
//# sourceMappingURL=button.d.ts.map