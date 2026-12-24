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

export function PageLayout({
  title, subtitle, mode = 'standalone', children, actions,
}: PageLayoutProps) {
  const isEmbedded = mode === 'embedded';
  const Container = isEmbedded ? 'section' : 'main';
  const Heading = isEmbedded ? 'h2' : 'h1';

  return (
    <Container className={isEmbedded ? 'page-layout page-layout--embedded' : 'page-layout'}>
      <header className="page-layout__header">
        <div>
          <Heading className="page-layout__title">{title}</Heading>
          {subtitle && <p className="page-layout__subtitle">{subtitle}</p>}
        </div>
        {actions}
      </header>
      {children}
    </Container>
  );
}
