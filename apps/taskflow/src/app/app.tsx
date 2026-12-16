import './app.css';

import {ProjectsPage} from "../pages/projects";
import {PageLayout} from "../shared/ui/PageLayout";
import {useEffect} from "react";
import {Button} from "../shared/ui/Button";
import {useAppSelector} from "./store/hooks";
import {themeToggled} from "./store/settings-slice";
import {useDispatch} from "react-redux";

export function App() {
  const dispatch = useDispatch();
  const theme = useAppSelector(
    (state) => state.settings.theme
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('taskflow-theme', theme);
    } catch {
      console.error('Не удалось сменить тему')
    }
  }, [theme]);

  return (
    <PageLayout
      title="TaskFlow"
      subtitle="Управление проектами"
      actions={
        <Button onClick={() => dispatch(themeToggled())}>
          Изменить тему
        </Button>
      }>
      <ProjectsPage/>
    </PageLayout>
  );
}

export default App;


