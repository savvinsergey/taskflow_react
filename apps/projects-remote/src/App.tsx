import { ProjectsApp } from '@taskflow/projects';
import type { ProjectsRemoteProps } from 'contracts';

export function App({ config, events }: ProjectsRemoteProps) {
  return <ProjectsApp config={{
      ...config,
      events,
    }}
    mode="embedded"
  />;
}

export default App;
