import type { ReactNode } from 'react';
import styles from './page-layout.module.scss';
interface PageLayoutProps { title: string; subtitle?: string; children: ReactNode; actions?: ReactNode; }
export function PageLayout({ title, subtitle, children, actions }: PageLayoutProps) {
  return <main className={styles.layout}>
    <header className={styles.header}>
      <div><h1 className={styles.title}>{title}</h1>{subtitle && <p className={styles.subtitle}>{subtitle}</p>}</div>
      {actions}
    </header>
    {children}
  </main>;
}
