import {Component, type ReactNode, Suspense, useMemo, useState} from "react";
import {AnalyticsProps, Project} from "contracts";
import useProjects from "../hooks/use-projects";
import {lazyProvider} from "../mf";
import {useNavigate, useParams} from "react-router";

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

export function AnalyticsPage() {
  const [retryKey, setRetryKey] = useState(0);
  const {loading, error, projects} = useProjects();
  const navigate = useNavigate();

  const ProviderAnalytics = useMemo(
    () => lazyProvider<AnalyticsProps>('analytics', 'App'),
    [retryKey]
  );

  function handleProjectSelect(id: Project['id']) {
    void navigate(`/projects/${id}`);
  }

  return <div>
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
        <ProviderAnalytics projects={projects} onProjectSelect={handleProjectSelect}/>
      </ProviderBoundary>
    )}
  </div>;
}
