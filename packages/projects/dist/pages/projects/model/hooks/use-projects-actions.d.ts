import { Project } from '../../../../entities/project';
interface UseProjectsActionsParams {
    removeFavorite: (id: Project['id']) => void;
    updatingId?: Project['id'];
}
export declare function useProjectsActions({ removeFavorite, updatingId, }: UseProjectsActionsParams): {
    actionError: string | null;
    isProjectBusy: (id: Project["id"]) => boolean;
    isActionPending: boolean;
    deleteProject: (id: Project["id"]) => Promise<void>;
    archiveProjects: (ids: Project["id"][]) => Promise<void>;
    archiveProject: (id: Project["id"]) => Promise<void>;
    restoreProject: (id: Project["id"], version: Project["version"]) => Promise<void>;
};
export {};
//# sourceMappingURL=use-projects-actions.d.ts.map