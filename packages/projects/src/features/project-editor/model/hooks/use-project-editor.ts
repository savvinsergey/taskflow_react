import {useCallback, useState} from 'react';

import {
  useCreateProjectMutation,
  useUpdateProjectMutation,
  type Project,
} from '../../../../entities/project';

import type { EditorState } from '../editor-state';
import type {ProjectFormValues, ProjectSnapshot} from '../project-form.schema';
import type { ProjectSaveResult } from '../project-save-result';
import {projectSaveErrorSchema, projectVersionConflictSchema} from "../project-save-error.schema";

export type SaveMode = 'default' | 'overwrite';

export function useProjectEditor() {
  const [editor, setEditor] = useState<EditorState>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [conflictProject, setConflictProject] =
    useState<ProjectSnapshot | null>(null);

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

  const openEdit = useCallback((project: Project) => {
    setConflictProject(null);
    setSaveError(null);
    setEditor({ mode: 'edit', project });
  }, [setEditor])

  const acceptServerVersion = () => {
    if (conflictProject) {
      setEditor({ mode: 'edit', project: conflictProject });
      setConflictProject(null);
      setSaveError(null);
    }
  }

  const close = (): void => {
    setConflictProject(null);
    setSaveError(null);
    setEditor(null);
  }

  const save = async (
    values: ProjectFormValues,
    mode: SaveMode = 'default'
  ): Promise<ProjectSaveResult> => {
    if (!editor || isSubmitting) {
      return { success: false };
    }

    setSaveError(null);

    try {
      if (editor?.mode === 'edit') {
        if (mode === 'overwrite' && !conflictProject) {
          return { success: false };
        }

        const version = mode === 'overwrite' && conflictProject
          ? conflictProject.version
          : editor.project.version;

        await updateProject({
          id: editor.project.id,
          version,
          changes: values
        }).unwrap();
      } else {
        await createProject(values).unwrap();
      }

      close();

      return { success: true };
    } catch(error) {
      const parsedConflictError = projectVersionConflictSchema.safeParse(error);
      if (parsedConflictError.success) {
        setConflictProject(parsedConflictError.data.data.currentProject);
        return { success: false };
      }

      const parsedSaveError = projectSaveErrorSchema.safeParse(error);
      if (parsedSaveError.success) {
        return {
          success: false,
          fieldErrors: parsedSaveError.data.data.fieldErrors,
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
    conflictProject,
    acceptServerVersion,
    openCreate,
    openEdit,
    close,
    save,
  };
}
