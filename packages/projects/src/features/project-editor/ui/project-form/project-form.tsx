
import {useEffect} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button} from "../../../../shared/ui/Button";
import {
  projectFormSchema,
  type ProjectFormValues
} from "../../model/project-form.schema";
import {ProjectSaveResult} from "../../model/project-save-result";
import './project-form.css';

interface ProjectFormProps {
  initialValues?: ProjectFormValues;
  submitLabel: string;
  isSubmitting: boolean;
  saveError: string | null;
  onSubmit: (values: ProjectFormValues) => Promise<ProjectSaveResult>;
  onCancel: () => void;
}

export function ProjectForm({ initialValues, submitLabel, isSubmitting, saveError,
                              onCancel, onSubmit }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    setFocus,
    setError,
    formState: { errors, isSubmitting: isFormSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
    },
  });

  const isBusy = isSubmitting || isFormSubmitting;

  useEffect(() => {
    setFocus('name');
  }, [setFocus]);

  const submitForm = handleSubmit(
    async (values) => {
      if (isSubmitting) return;

      const result = await onSubmit(values);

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
    });


  return (
    <form className="project-form"
          aria-busy={isBusy}
          onSubmit={submitForm}>
      <h2 className="project-form__heading">{initialValues ? 'Редактирование проекта' : 'Новый проект'}</h2>

      {saveError && (
        <p className="project-form__error project-form__error--server" role="alert">{saveError}</p>
      )}

      <p className="project-form__hint">Название обязательно. Описание поможет команде понять цель проекта.</p>
      <div className="project-form__field">
        <label htmlFor="project-name" className="project-form__label">Название проекта</label>
        <input
          id="project-name"
          className="project-form__input"
          placeholder="Например, обновление сайта"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'project-name-error' : undefined}
          disabled={isBusy}
          {...register('name')}
        />
        {
          errors.name &&
            <span className="project-form__error" id="project-name-error">
              {errors.name.message}
            </span>
        }
      </div>
      <div className="project-form__field">
        <label htmlFor="project-description" className="project-form__label">Описание</label>
        <textarea
          id="project-description"
          className={`project-form__input project-form__textarea`}
          placeholder="Что нужно сделать и какой результат ожидается"
          aria-invalid={!!errors.description}
          aria-describedby={
            errors.description ? 'project-description-error' : undefined
          }
          disabled={isBusy}
          {...register('description')}
        />
        {
          errors.description &&
            <span className="project-form__error" id="project-description-error">
              {errors.description.message}
            </span>
        }
      </div>

      <div className="project-form__actions">
      <Button variant="secondary" type="button"
              disabled={isBusy}
              onClick={onCancel}>
        Отменить
      </Button>
      <Button type="submit"
        disabled={isBusy}>
        {isBusy && <span className="project-form__spinner" aria-hidden="true" />}
        {isBusy ? 'Сохраняем…' : submitLabel}
      </Button>
      </div>
    </form>
  );
}
