import './app.css';

import {ProjectsPage} from "../pages/projects";
import {PageLayout} from "../shared/ui/PageLayout";
import {useEffect} from "react";
import {Button} from "../shared/ui/Button";
import {useAppSelector, useAppDispatch} from "./store/hooks";
import {themeToggled} from "./store/settings-slice";
import type { PageLayoutMode } from '../shared/ui/PageLayout';

interface AppProps {
  mode: PageLayoutMode;
}

export function App({ mode }: AppProps) {
  const isEmbedded = mode === 'embedded';
  const dispatch = useAppDispatch();
  const theme = useAppSelector(
    (state) => state.settings.theme
  );

  useEffect(() => {
    try {
      localStorage.setItem('taskflow-theme', theme);
    } catch {
      console.error('Не удалось сменить тему')
    }
  }, [theme]);

  return (
    <div
      className="projects-app"
      data-theme={theme}
    >
      <PageLayout
        title={isEmbedded ? 'Управление проектами' : 'TaskFlow'}
        subtitle={isEmbedded ? undefined : 'Управление проектами'}
        mode={mode}
        actions={
          <Button onClick={() => dispatch(themeToggled())}>
            Изменить тему
          </Button>
        }>
        <ProjectsPage/>
      </PageLayout>
    </div>
  );
}

export default App;


