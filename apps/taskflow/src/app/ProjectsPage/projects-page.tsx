import styles from './projects-page.module.scss';
import {ProjectCard} from "./ProjectCard/project-card";
import {Project} from "../project";
import {ProjectForm, ProjectFormValues} from "./ProjectForm/project-form";
import {EditorState} from "../app";
import {Button} from "../ui/Button/button";

interface ProjectsPageProps {
  projects: Project[];
  editor: EditorState;

  onDelete: (id: Project['id']) => void;
  onArchive: (id: Project['id']) => void;

  onSave: (values: ProjectFormValues, id?: Project['id']) => void;
  onCreate: () => void;
  onEdit: (id: Project['id']) => void;
  onCancel: () => void
}

export function ProjectsPage({ projects, editor,
                               onDelete, onArchive, onSave, onCreate, onEdit, onCancel }: ProjectsPageProps) {
  const activeProjects = projects.filter(
    (project) => project.status === 'active'
  )

  const initialFormValues = editor?.mode === 'edit'
    ? projects.find(({ id }) => id === editor.projectId)
    : undefined;

  const submitLabel = editor?.mode === 'edit'
    ? 'Сохранить' : 'Создать'

  return (
    <div className={styles.page}>
      {
        editor !== null
        && <ProjectForm
            key={editor.mode === 'edit' ? editor.projectId : 'create'}
            initialValues={initialFormValues}
            submitLabel={submitLabel}
            onSubmit={
              (values) =>
                onSave(
                  values,
                  editor.mode === 'edit' ? editor.projectId : undefined
                )
            }
            onCancel={onCancel}/>
      }

      <div className={styles.toolbar}>
      {
        editor === null &&
        <Button type="button" variant="primary"
                onClick={onCreate}>
            Создать проект
        </Button>
      }

      <p className={styles.summary}>Активных проектов: {activeProjects.length}</p>
      </div>

      {activeProjects.length > 0 ? (
        <div className={styles.grid}>{activeProjects.map((project) => (
          <ProjectCard key={project.id}
                       project={project}
                       onDelete={onDelete}
                       onArchive={onArchive}
                       onEdit={onEdit}
          />
        ))}</div>
      ) : (
        <p className={styles.empty}>Активных проектов пока нет. Создайте первый проект, чтобы начать.</p>
      )}
    </div>
  );
}
