import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import './global.css';
import { ProjectsApp } from '@taskflow/projects';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

async function bootstrap(): Promise<void> {
  if (
    import.meta.env.DEV &&
    import.meta.env.VITE_API_MOCKING === 'enabled'
  ) {
    const { worker } = await import('./mocks/browser');

    await worker.start({
      onUnhandledFrame: 'bypass',
    });
  }

  root.render(
    <StrictMode>
      <ProjectsApp config={{
        apiUrl: new URL('/api/', window.location.origin).href,
      }}/>
    </StrictMode>
  );
}

void bootstrap().catch((error) => {
  console.error('Не удалось запустить приложение', error);
});
