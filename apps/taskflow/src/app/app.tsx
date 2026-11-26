// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {projects} from "./projects.mock";
import {PageLayout} from "./ui/PageLayout/page-layout";
import {Button} from "./ui/Button/button";

export function App() {
  return (
    <PageLayout
      title = 'Tackflow'
      subtitle = "Управление проектами"
      actions = {
        <Button>Создать проект</Button>
      }>
      <ProjectsPage projects = {projects}/>
    </PageLayout>
  );
}

export default App;


