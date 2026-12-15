import './projects-page.css';
import type { Project } from '../../entities/project';
import { EditorState } from "../app";
import { ProjectFormValues } from "./ProjectForm/project-form.schema";
import { ProjectSaveResult } from "../project-save-result";
interface ProjectsPageProps {
    projects: Project[];
    editor: EditorState;
    favoriteIds: Project['id'][];
    archivingIds: Project['id'][];
    deletingId: Project['id'] | undefined;
    updatingId: Project['id'] | undefined;
    isSubmitting: boolean;
    saveError: string | null;
    onDelete: (id: Project['id']) => void;
    onArchive: (id: Project['id']) => void;
    onRestore: (id: Project['id']) => void;
    onArchiveAllSelected: (ids: Project['id'][]) => void;
    onSave: (values: ProjectFormValues, id?: Project['id']) => Promise<ProjectSaveResult>;
    onCreate: () => void;
    onEdit: (id: Project['id']) => void;
    onCancel: () => void;
    onToggleFavorite: (id: Project['id']) => void;
}
export declare function ProjectsPage({ projects, editor, favoriteIds, isSubmitting, saveError, archivingIds, deletingId, updatingId, onDelete, onArchive, onRestore, onSave, onCreate, onEdit, onCancel, onToggleFavorite, onArchiveAllSelected }: ProjectsPageProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=projects-page.d.ts.map