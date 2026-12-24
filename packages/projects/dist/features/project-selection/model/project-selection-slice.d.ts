import type { Project } from '../../../entities/project';
export interface ProjectSelectionState {
    selectedIds: Project['id'][];
}
export declare const projectSelectionToggled: import("@reduxjs/toolkit").ActionCreatorWithPayload<string, "project-selection/projectSelectionToggled">, visibleProjectsSelected: import("@reduxjs/toolkit").ActionCreatorWithPayload<string[], "project-selection/visibleProjectsSelected">, visibleProjectsDeselected: import("@reduxjs/toolkit").ActionCreatorWithPayload<string[], "project-selection/visibleProjectsDeselected">, projectSelectionCleared: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"project-selection/projectSelectionCleared">;
export declare const projectSelectionReducer: import("redux").Reducer<ProjectSelectionState>;
//# sourceMappingURL=project-selection-slice.d.ts.map