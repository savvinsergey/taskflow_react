import { type Project } from '../../../../entities/project';
import type { EditorState } from '../editor-state';
import type { ProjectFormValues } from '../project-form.schema';
import type { ProjectSaveResult } from '../project-save-result';
export type SaveMode = 'default' | 'overwrite';
export declare function useProjectEditor(): {
    editor: EditorState;
    saveError: string | null;
    isSubmitting: boolean;
    updatingId: string | undefined;
    conflictProject: {
        id: string;
        name: string;
        description: string;
        version: number;
    } | null;
    acceptServerVersion: () => void;
    openCreate: () => void;
    openEdit: (project: Project) => void;
    close: () => void;
    save: (values: ProjectFormValues, mode?: SaveMode) => Promise<ProjectSaveResult>;
};
//# sourceMappingURL=use-project-editor.d.ts.map