import { Project } from "./project.js";
export interface AnalyticsProps {
    projects: readonly Project[];
    onProjectSelect: (id: Project['id']) => void;
}
//# sourceMappingURL=analytics.d.ts.map