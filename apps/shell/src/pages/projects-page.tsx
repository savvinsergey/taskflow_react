import type { ProjectsRemoteProps } from 'contracts';

import { ProviderBoundary } from '../components/provider-boundary';
import {useRemoteComponent} from "../hooks/use-remote-component";
import {projectsEventsAdapter} from "../realtime/projects-events-adapter";

export function ProjectsPage() {
  const {
    Remote: ProjectsRemote,
    retryKey,
    retry,
  } = useRemoteComponent<ProjectsRemoteProps>('projects');

  return <div>
    <ProviderBoundary
      key={retryKey}
      name="projects"
      skeletonText="Загружаем проекты..."
      errorMessage="Проекты временно недоступны"
      onRetry={retry}
    >
      <ProjectsRemote config={{
        apiUrl: 'http://localhost:3001/api/',
      }}
      events={projectsEventsAdapter}/>
    </ProviderBoundary>
  </div>;
}
