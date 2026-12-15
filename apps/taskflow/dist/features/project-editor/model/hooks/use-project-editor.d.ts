import { type Project } from '../../../../entities/project';
import type { EditorState } from '../editor-state';
import type { ProjectFormValues } from '../project-form.schema';
import type { ProjectSaveResult } from '../project-save-result';
export declare function useProjectEditor(): {
    editor: EditorState;
    saveError: string | null;
    isSubmitting: boolean;
    updatingId: string | undefined;
    openCreate: () => void;
    openEdit: (projectId: Project["id"]) => void;
    close: () => void;
    save: (values: ProjectFormValues) => Promise<ProjectSaveResult>;
};
//# sourceMappingURL=use-project-editor.d.ts.map