import {ProjectFormValues} from "./project-form.schema";

export type ProjectSaveResult =
  | { success: true }
  | {
      success: false;
      fieldErrors?: Partial<Record<keyof ProjectFormValues, string>>;
    };
