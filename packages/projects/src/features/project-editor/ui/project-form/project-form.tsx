
import {useEffect} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { Button, FormField, Input, Textarea } from '@taskflow/ui';
import {
  projectFormSchema,
  type ProjectFormValues, type ProjectSnapshot
} from "../../model/project-form.schema";
import {ProjectSaveResult} from "../../model/project-save-result";
import './project-form.css';
import {SaveMode} from "../../model/hooks/use-project-editor";

interface ProjectFormProps {
  initialValues?: ProjectFormValues;
  submitLabel: string;
  isSubmitting: boolean;
  conflictProject: ProjectSnapshot | null;
  saveError: string | null;
  onSubmit: (values: ProjectFormValues,  mode?: SaveMode ) => Promise<ProjectSaveResult>;
  onCancel: () => void;
  onAcceptServerVersion: () => void;
}

export function ProjectForm({ initialValues, submitLabel, isSubmitting, saveError, conflictProject,
                              onCancel, onSubmit, onAcceptServerVersion }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    setFocus,
    setError,
    reset,
    formState: { errors, isSubmitting: isFormSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
    },
  });

  const isBusy = isSubmitting || isFormSubmitting;
  const hasConflictProject = !!conflictProject;

  useEffect(() => {
    setFocus('name');
  }, [setFocus]);

  const submitForm = (mode: SaveMode) =>
    handleSubmit(
      async (values) => {
        if (isSubmitting) return;
        if (mode === 'default' && conflictProject) return;

        const result = await onSubmit(values, mode);

        if (!result.success && result.fieldErrors?.name) {
          setError(
            'name',
            {
              type: 'server',
              message: result.fieldErrors.name,
            },
            { shouldFocus: true }
          );
        }
      }
    );

  const handleAcceptServerVersion = (): void => {
    if (!conflictProject) return;

    reset({
      name: conflictProject.name,
      description: conflictProject.description,
    });

    onAcceptServerVersion();
  }

  return (
    <form className="project-form"
          aria-busy={isBusy}
          noValidate
          onSubmit={submitForm('default')}>
      <h2 className="project-form__heading">{initialValues ? 'Редактирование проекта' : 'Новый проект'}</h2>

      {conflictProject && (
        <section className="project-form__conflict">
          <div className="project-form__conflict-header" role="alert">
            <span
              className="project-form__conflict-icon"
              aria-hidden="true">
              !
            </span>

            <div>
              <h3 className="project-form__conflict-title">
                Обнаружены изменения
              </h3>

              <p className="project-form__conflict-message">
                Другой пользователь изменил проект.
                Ваши изменения остались в форме.
              </p>
            </div>
          </div>

          <div className="project-form__conflict-preview">
            <div className="project-form__conflict-meta">
              <span>Версия на сервере</span>

              <span className="project-form__conflict-version">
               v{conflictProject.version}
               </span>
            </div>

            <strong>{conflictProject.name}</strong>

            <p>{conflictProject.description || 'Без описания'}</p>
          </div>

          <div className="project-form__conflict-actions">
            <Button
              type="button"
              variant="secondary"
              disabled={isBusy}
              onClick={handleAcceptServerVersion}>
              Загрузить актуальные данные
            </Button>

            <Button
              type="button"
              variant="primary"
              disabled={isBusy}
              onClick={submitForm('overwrite')}>
              Сохранить мои изменения
            </Button>
          </div>
        </section>
      )}

      {saveError && (
        <p className="project-form__error project-form__error--server" role="alert">{saveError}</p>
      )}

      <p className="project-form__hint">Название обязательно. Описание поможет команде понять цель проекта.</p>
      <div className="project-form__fields">
        <FormField label="Название проекта" error={errors.name?.message} required>
          {(fieldProps) => (
            <Input
              {...register('name')}
              {...fieldProps}
              placeholder="Например, обновление сайта"
              disabled={isBusy}
            />
          )}
        </FormField>
        <FormField label="Описание" error={errors.description?.message}>
          {(fieldProps) => (
            <Textarea
              {...register('description')}
              {...fieldProps}
              placeholder="Что нужно сделать и какой результат ожидается"
              disabled={isBusy}
            />
          )}
        </FormField>
      </div>

      <div className="project-form__actions">
        <Button variant="secondary" type="button"
                disabled={isBusy}
                onClick={onCancel}>
          Отменить
        </Button>
        <Button
          type="submit"
          loading={isBusy}
          disabled={hasConflictProject}
        >
          {isBusy ? 'Сохраняем…' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
