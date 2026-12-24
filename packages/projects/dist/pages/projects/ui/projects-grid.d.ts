import { type ReactNode } from 'react';
import type { Project } from '../../../entities/project';
interface ProjectsGridProps {
    projects: readonly Project[];
    emptyMessage: string;
    renderProject: (project: Project) => ReactNode;
}
export declare function ProjectsGrid({ projects, emptyMessage, renderProject, }: ProjectsGridProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=projects-grid.d.ts.map