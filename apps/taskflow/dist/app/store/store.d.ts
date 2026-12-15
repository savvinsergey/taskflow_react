export declare function makeStore(): import("@reduxjs/toolkit").EnhancedStore<{
    settings: import("./settings-slice").SettingsState;
    projectSelection: import("../../features/project-selection").ProjectSelectionState;
    projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
        getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project[], "projectsApi", unknown>;
        createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
        updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
        deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
        archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
    }, "Project", "projectsApi">;
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
        settings: import("./settings-slice").SettingsState;
        projectSelection: import("../../features/project-selection").ProjectSelectionState;
        projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
            getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project[], "projectsApi", unknown>;
            createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
            updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
            deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
            archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
        }, "Project", "projectsApi">;
    }, undefined, import("redux").UnknownAction>;
}>, import("redux").StoreEnhancer]>>;
export declare const store: import("@reduxjs/toolkit").EnhancedStore<{
    settings: import("./settings-slice").SettingsState;
    projectSelection: import("../../features/project-selection").ProjectSelectionState;
    projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
        getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project[], "projectsApi", unknown>;
        createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
        updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
        deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
        archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
    }, "Project", "projectsApi">;
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
        settings: import("./settings-slice").SettingsState;
        projectSelection: import("../../features/project-selection").ProjectSelectionState;
        projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
            getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project[], "projectsApi", unknown>;
            createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
            updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", import("@taskflow/contracts").Project, "projectsApi", unknown>;
            deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
            archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").FetchBaseQueryFn, "Project", void, "projectsApi", unknown>;
        }, "Project", "projectsApi">;
    }, undefined, import("redux").UnknownAction>;
}>, import("redux").StoreEnhancer]>>;
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
//# sourceMappingURL=store.d.ts.map