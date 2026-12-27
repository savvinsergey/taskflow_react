import '@taskflow/ui/styles.css';
import '../styles.css';
import type { AppDependencies } from '../shared/config';
import type { PageLayoutMode } from '../shared/ui/PageLayout';
export type ProjectsAppMode = PageLayoutMode;
export interface ProjectsAppProps {
    config: AppDependencies;
    mode?: ProjectsAppMode;
}
export declare function ProjectsApp({ config, mode }: ProjectsAppProps): import("react").JSX.Element;
//# sourceMappingURL=projects-app.d.ts.map