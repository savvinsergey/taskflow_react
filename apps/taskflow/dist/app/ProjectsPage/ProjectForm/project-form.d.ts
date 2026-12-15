import './project-form.css';
import { ProjectFormValues } from "./project-form.schema";
import { ProjectSaveResult } from "../../project-save-result";
interface ProjectFormProps {
    initialValues?: ProjectFormValues;
    submitLabel: string;
    isSubmitting: boolean;
    saveError: string | null;
    onSubmit: (values: ProjectFormValues) => Promise<ProjectSaveResult>;
    onCancel: () => void;
}
export declare function ProjectForm({ initialValues, submitLabel, isSubmitting, saveError, onCancel, onSubmit }: ProjectFormProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=project-form.d.ts.map