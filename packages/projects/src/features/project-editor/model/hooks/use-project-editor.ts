import {useCallback, useState} from 'react';

import {
  useCreateProjectMutation,
  useUpdateProjectMutation,
  type Project,
} from '../../../../entities/project';

import type { EditorState } from '../editor-state';
import type { ProjectFormValues } from '../project-form.schema';
import type { ProjectSaveResult } from '../project-save-result';
import {projectSaveErrorSchema} from "../project-save-error.schema";

export function useProjectEditor() {
  const [editor, setEditor] = useState<EditorState>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [createProject, { isLoading: isCreating }] =
    useCreateProjectMutation();

  const [updateProject, updateState] =
    useUpdateProjectMutation();

  const isSubmitting = isCreating || updateState.isLoading;

  const updatingId = updateState.isLoading
    ? updateState.originalArgs?.id
    : undefined;

  const openCreate = (): void => {
    setSaveError(null);
    setEditor({ mode: 'create' });
  }

  const openEdit = useCallback((projectId: Project['id']) => {
    setSaveError(null);
    setEditor({ mode: 'edit', projectId });
  }, [setEditor])

  const close = (): void => {
    setSaveError(null);
    setEditor(null);
  }

  const save = async (values: ProjectFormValues): Promise<ProjectSaveResult> => {
    if (!editor || isSubmitting) {
      return { success: false };
    }

    setSaveError(null);

    try {
      if (editor?.mode === 'edit') {
        await updateProject({
          id: editor.projectId,
          changes: values
        }).unwrap();
      } else {
        await createProject(values).unwrap();
      }

      close();

      return { success: true };
    } catch(error) {
      const parsed = projectSaveErrorSchema.safeParse(error);

      if (parsed.success) {
        return {
          success: false,
          fieldErrors: parsed.data.data.fieldErrors,
        };
      }

      setSaveError('Не удалось сохранить проект');

      return { success: false };
    }
  }

  return {
    editor,
    saveError,
    isSubmitting,
    updatingId,
    openCreate,
    openEdit,
    close,
    save,
  };
}
