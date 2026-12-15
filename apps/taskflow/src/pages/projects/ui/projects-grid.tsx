import {Fragment, type ReactNode} from "react";
import type { Project } from '../../../entities/project';

interface ProjectsGridProps {
  projects: readonly Project[];
  emptyMessage: string;
  renderProject: (project: Project) => ReactNode;
}

export function ProjectsGrid({ projects, emptyMessage, renderProject }: ProjectsGridProps) {
  return (
    projects.length > 0 ? (
      <div className="projects-page__grid">
        {
          projects.map((project) => (
            <Fragment key={project.id}>
              {renderProject(project)}
            </Fragment>
          ))
        }
      </div>
    ) : (
      <p className="projects-page__empty">
        {emptyMessage}
      </p>
    )
  );
}
