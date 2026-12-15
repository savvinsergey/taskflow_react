import { ProjectFormValues } from "./ProjectsPage/ProjectForm/project-form.schema";
export type ProjectSaveResult = {
    success: true;
} | {
    success: false;
    fieldErrors?: Partial<Record<keyof ProjectFormValues, string>>;
};
//# sourceMappingURL=project-save-result.d.ts.map