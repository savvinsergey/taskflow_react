import type { ReactNode } from 'react';
import './page-layout.css';
interface PageLayoutProps { title: string; subtitle?: string; children: ReactNode; actions?: ReactNode; }
export function PageLayout({ title, subtitle, children, actions }: PageLayoutProps) {
  return <main className="page-layout">
    <header className="page-layout__header">
      <div><h1 className="page-layout__title">{title}</h1>{subtitle && <p className="page-layout__subtitle">{subtitle}</p>}</div>
      {actions}
    </header>
    {children}
  </main>;
}
