import type { Project } from "contracts";
interface ProjectTasksChartProps {
    projects: readonly Project[];
    onProjectSelect: (id: Project['id']) => void;
}
export declare function ProjectTasksChart({ projects, onProjectSelect }: ProjectTasksChartProps): import("react").JSX.Element;
export default ProjectTasksChart;
