import type { Project } from '../../../entities/project';
export type EditorState = {
    mode: 'create';
} | {
    mode: 'edit';
    project: Pick<Project, 'id' | 'name' | 'description' | 'version'>;
} | null;
//# sourceMappingURL=editor-state.d.ts.map