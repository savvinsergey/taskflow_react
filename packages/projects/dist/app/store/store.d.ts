import type { AppDependencies } from '../../shared/config';
export declare function makeStore(dependencies: AppDependencies): import("@reduxjs/toolkit").EnhancedStore<{
    settings: import("./settings-slice").SettingsState;
    projectSelection: import("../../features/project-selection").ProjectSelectionState;
    projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
        getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", import("contracts").Project[], "projectsApi", unknown>;
        createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", import("contracts").Project, "projectsApi", unknown>;
        updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", import("contracts").Project, "projectsApi", unknown>;
        deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>;
        archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>;
    }, "Project", "projectsApi">;
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
        settings: import("./settings-slice").SettingsState;
        projectSelection: import("../../features/project-selection").ProjectSelectionState;
        projectsApi: import("@reduxjs/toolkit/query").CombinedState<{
            getProjects: import("@reduxjs/toolkit/query").QueryDefinition<import("../../entities/project/api/projects-api-slice").GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", import("contracts").Project[], "projectsApi", unknown>;
            createProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").CreateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", import("contracts").Project, "projectsApi", unknown>;
            updateProject: import("@reduxjs/toolkit/query").MutationDefinition<import("../../entities/project/api/projects-api-types").UpdateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", import("contracts").Project, "projectsApi", unknown>;
            deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>;
            archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>;
        }, "Project", "projectsApi">;
    }, AppDependencies, import("redux").UnknownAction>;
}>, import("redux").StoreEnhancer]>>;
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
//# sourceMappingURL=store.d.ts.map