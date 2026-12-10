import {projects} from "@/app/projects.mock";
import {ProjectsCatalog} from "@/components/projects-catalog";

export default function ProjectsPage() {
  return <>
    <h1>Проекты</h1>
    <ProjectsCatalog projects={projects} />
  </>
}
