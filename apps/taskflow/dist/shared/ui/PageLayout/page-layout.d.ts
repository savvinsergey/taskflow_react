import type { ReactNode } from 'react';
import './page-layout.css';
interface PageLayoutProps {
    title: string;
    subtitle?: string;
    children: ReactNode;
    actions?: ReactNode;
}
export declare function PageLayout({ title, subtitle, children, actions }: PageLayoutProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=page-layout.d.ts.map