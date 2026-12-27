import type { ComponentPropsWithoutRef } from 'react';
export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeSize = 'sm' | 'md';
export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
    variant?: BadgeVariant;
    size?: BadgeSize;
    dot?: boolean;
};
export declare function Badge({ variant, size, dot, className, ...props }: BadgeProps): import("react").JSX.Element;
//# sourceMappingURL=badge.d.ts.map