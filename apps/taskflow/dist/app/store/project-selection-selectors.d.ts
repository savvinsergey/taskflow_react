import type { RootState } from './store';
export declare const selectSelectedIds: (state: RootState) => string[];
export declare const selectSelectedCount: (state: RootState) => number;
export declare const selectSelectedIdsSet: ((state: {
    settings: import("./settings-slice").SettingsState;
    projectSelection: import("./project-selection-slice").ProjectSelectionState;
    projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
        getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project[], "projectsApi", unknown>;
        createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
        updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
        deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
        archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
    }, "Project", "projectsApi">;
}) => Set<string>) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string[]) => Set<string>;
    memoizedResultFunc: ((resultFuncArgs_0: string[]) => Set<string>) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => Set<string>;
    dependencies: [(state: RootState) => string[]];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import("reselect").weakMapMemoize;
    argsMemoize: typeof import("reselect").weakMapMemoize;
};
//# sourceMappingURL=project-selection-selectors.d.ts.map