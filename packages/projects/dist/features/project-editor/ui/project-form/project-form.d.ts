import { type ProjectFormValues, type ProjectSnapshot } from "../../model/project-form.schema";
import { ProjectSaveResult } from "../../model/project-save-result";
import './project-form.css';
import { SaveMode } from "../../model/hooks/use-project-editor";
interface ProjectFormProps {
    initialValues?: ProjectFormValues;
    submitLabel: string;
    isSubmitting: boolean;
    conflictProject: ProjectSnapshot | null;
    saveError: string | null;
    onSubmit: (values: ProjectFormValues, mode?: SaveMode) => Promise<ProjectSaveResult>;
    onCancel: () => void;
    onAcceptServerVersion: () => void;
}
export declare function ProjectForm({ initialValues, submitLabel, isSubmitting, saveError, conflictProject, onCancel, onSubmit, onAcceptServerVersion }: ProjectFormProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=project-form.d.ts.map