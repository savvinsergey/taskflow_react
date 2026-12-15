import type { Project } from '../../../entities/project';
export type EditorState = {
    mode: 'create';
} | {
    mode: 'edit';
    projectId: Project['id'];
} | null;
//# sourceMappingURL=editor-state.d.ts.map