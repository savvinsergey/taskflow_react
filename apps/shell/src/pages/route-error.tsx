import type { ReactNode } from 'react';
import { Link } from 'react-router';
import './project-pages.css';

interface RouteErrorProps {
  code?: number;
  title: string;
  description: string;
  children?: ReactNode;
}

export function RouteError({ code, title, description, children }: RouteErrorProps) {
  return (
    <section className="project-page route-error">
      <div className="project-page__card">
        <div className="route-error__code" aria-hidden="true">{code ?? '!'}</div>
        <div role="alert">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="route-error__actions">
          <Link className="project-page__button" to="/analytics">К аналитике</Link>
          {children}
        </div>
      </div>
    </section>
  );
}
