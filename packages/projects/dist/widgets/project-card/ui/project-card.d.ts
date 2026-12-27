import { type Project } from '../../../entities/project';
import './project-card.css';
interface ProjectCardProps {
    project: Project;
    isFavorite: boolean;
    isSelected: boolean;
    isBusy: boolean;
    onToggleSelection: (id: Project['id']) => void;
    onToggleFavorite: (id: Project['id']) => void;
    onDelete: (id: Project['id']) => void;
    onArchive: (id: Project['id']) => void;
    onRestore: (id: Project['id'], version: Project['version']) => void;
    onEdit: (project: Project) => void;
}
export declare const ProjectCard: import("react").MemoExoticComponent<({ project, isFavorite, isSelected, isBusy, onDelete, onArchive, onRestore, onEdit, onToggleSelection, onToggleFavorite }: ProjectCardProps) => import("react").JSX.Element>;
export {};
//# sourceMappingURL=project-card.d.ts.map