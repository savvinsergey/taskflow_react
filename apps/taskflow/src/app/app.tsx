// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import {ProjectsPage} from "./ProjectsPage/projects-page";
import {projects} from "./projects.mock";

export function App() {
  return (
    <main>
      <h1>TaskFlow</h1>
      <h2>Управление проектами</h2>
      <ProjectsPage projects = {projects}/>
    </main>
  );
}

export default App;


