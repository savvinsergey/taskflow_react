import './shell.css';
import {Component, Suspense, type ReactNode, useState, useMemo} from 'react';
import { lazyProvider } from './mf';
import type { AnalyticsProps, Project } from 'contracts';
import useProjects from "./hooks/use-projects";

function AnalyticsSkeleton() {
  return (
    <div className="shell__skeleton" role="status">
      Загружаем аналитику…
      <div className="shell__placeholders" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
    </div>
  );
}

class ProviderBoundary extends Component<
  { children: ReactNode; name: string, onRetry: () => void },
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(
      `Error in ${this.props.name} boundary:`,
      error,
      errorInfo
    );
  }

  render() {
    if (this.state.error) {
      return (
        <div className="shell__alert" role="alert">
          <p>Аналитика временно недоступна</p>
          <button className="shell__retry" type="button"
                  onClick={this.props.onRetry}>
            Попробовать снова
          </button>
        </div>
      );
    }
    return (
      <Suspense fallback={<AnalyticsSkeleton />}>
        {this.props.children}
      </Suspense>
    );
  }
}


export function App() {
  const [retryKey, setRetryKey] = useState(0);
  const [selectedProjectId, setSelectedProjectId] =
    useState<Project['id'] | null>(null);
  const {loading, error, projects} = useProjects();

  const selectedProject = projects
    .find(project => project.id === selectedProjectId);

  const ProviderAnalytics = useMemo(
    () => lazyProvider<AnalyticsProps>('analytics', 'App'),
    [retryKey]
  );

  return (
    <main className="shell">
      <header className="shell__header">
        <h1 className="shell__brand">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <rect width="34" height="34" rx="10" fill="#6156d8" />
            <path d="M9 17l5 5 11-11" fill="none" stroke="white"
              strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          TaskFlow
        </h1>
        <div aria-live="polite" aria-atomic="true" className="shell__selection">
          {selectedProject && (
            <div className="shell__project">
              <span>Выбранный проект</span>
              <strong>{selectedProject.name}</strong>
            </div>
          )}
        </div>
      </header>
      {error && (
        <div className="shell__alert" role="alert">
          <p>Не удалось загрузить проекты. Попробуйте обновить страницу.</p>
        </div>
      )}
      {loading && <p className="shell__loading" role="status">Загружаем проекты…</p>}
      {!loading && !error && (
        <ProviderBoundary
          key={retryKey}
          name="analytics"
          onRetry={() => setRetryKey(previous => previous + 1)}
        >
          <ProviderAnalytics projects={projects} onProjectSelect={setSelectedProjectId}/>
        </ProviderBoundary>
      )}
    </main>
  );
}

export default App;
