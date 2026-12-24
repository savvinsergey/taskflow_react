import type { ReactNode } from 'react';
import './page-layout.css';
export type PageLayoutMode = 'standalone' | 'embedded';
interface PageLayoutProps {
    title: string;
    subtitle?: string;
    mode?: PageLayoutMode;
    children: ReactNode;
    actions?: ReactNode;
}
export declare function PageLayout({ title, subtitle, mode, children, actions, }: PageLayoutProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=page-layout.d.ts.map