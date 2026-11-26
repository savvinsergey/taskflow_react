import type { ReactNode } from 'react';

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
}

export function PageLayout({ title,subtitle, children, actions }: PageLayoutProps) {
  return <main>
    <header>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      {actions}
    </header>

    {children}
  </main>;
}
