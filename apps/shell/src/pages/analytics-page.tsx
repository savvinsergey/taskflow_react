import {AnalyticsProps, Project} from "contracts";
import useProjects from "../hooks/use-projects";
import {useNavigate} from "react-router";
import { ProviderBoundary } from '../components/provider-boundary'
import {useRemoteComponent} from "../hooks/use-remote-component";

export function AnalyticsPage() {

  const {loading, error, projects} = useProjects();
  const navigate = useNavigate();

  const {
    Remote: AnalyticsRemote,
    retryKey,
    retry,
  } = useRemoteComponent<AnalyticsProps>('analytics');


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
        skeletonText="Загружаем аналитику..."
        errorMessage="Аналитика временно недоступна"
        onRetry={retry}
      >
        <AnalyticsRemote projects={projects} onProjectSelect={handleProjectSelect}/>
      </ProviderBoundary>
    )}
  </div>;
}
