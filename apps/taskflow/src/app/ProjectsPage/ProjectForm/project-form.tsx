import './project-form.css';
import type { Project } from '../../project';
import {FormEvent, useEffect, useRef, useState} from "react";
import {Button} from "../../ui/Button/button";

export type ProjectFormValues = Pick<
  Project,
  'name' | 'description'
>;

interface ProjectFormProps {
  initialValues?: ProjectFormValues;
  submitLabel: string;
  onSubmit: (values: ProjectFormValues) => void;
  onCancel: () => void;
}

export function ProjectForm({ initialValues, submitLabel, onCancel, onSubmit }: ProjectFormProps) {
  const [name, setName] = useState<string>(initialValues?.name ?? '');
  const [nameError, setNameError] = useState<string | null>(null);
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nameValue = name.trim();
    const descriptionValue = description.trim();
    if (!nameValue) {
      setNameError('Введите название проекта');
      return;
    }

    onSubmit({ name: nameValue, description: descriptionValue });
  }

  const handleCancel = () => {
    setName('');
    setNameError(null);
    setDescription('');

    onCancel();
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2 className="project-form__heading">{initialValues ? 'Редактирование проекта' : 'Новый проект'}</h2>
      <p className="project-form__hint">Название обязательно. Описание поможет команде понять цель проекта.</p>
      <div className="project-form__field">
        <label htmlFor="project-name" className="project-form__label">Название проекта</label>
        <input
          id="project-name"
          ref={nameRef}
          className="project-form__input"
          placeholder="Например, обновление сайта"
          aria-invalid={!!nameError}
          aria-describedby={nameError ? 'project-name-error' : undefined}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {
          nameError && <span className="project-form__error" id="project-name-error">{nameError}</span>
        }
      </div>
      <div className="project-form__field">
        <label htmlFor="project-description" className="project-form__label">Описание</label>
        <textarea
          id="project-description"
          className={`project-form__input project-form__textarea`}
          placeholder="Что нужно сделать и какой результат ожидается"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="project-form__actions">
      <Button variant="secondary" type="button" onClick={handleCancel}>
        Отменить
      </Button>
      <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
