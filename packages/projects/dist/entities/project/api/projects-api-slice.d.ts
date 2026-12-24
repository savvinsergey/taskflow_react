import type { Project } from 'contracts';
import { CreateProjectInput, UpdateProjectInput } from "./projects-api-types";
export interface GetProjectsArgs {
    search: string;
}
export declare const projectsApi: import("@reduxjs/toolkit/query").Api<import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, {
    getProjects: import("@reduxjs/toolkit/query").QueryDefinition<GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project[], "projectsApi", unknown>;
    createProject: import("@reduxjs/toolkit/query").MutationDefinition<CreateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>;
    updateProject: import("@reduxjs/toolkit/query").MutationDefinition<UpdateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>;
    deleteProject: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>;
    archiveProjects: import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>;
}, "projectsApi", "Project", import("@reduxjs/toolkit/query/react").ReactApiModules>;
export declare const useGetProjectsQuery: <R extends Record<string, any> = import("@reduxjs/toolkit/query/react").UseQueryStateDefaultResult<import("@reduxjs/toolkit/query").QueryDefinition<GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project[], "projectsApi", unknown>>>(arg: GetProjectsArgs | typeof import("@reduxjs/toolkit/query").skipToken, options?: (import("@reduxjs/toolkit/query").SubscriptionOptions<import("@reduxjs/toolkit/query").QueryDefinition<GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project[], "projectsApi", unknown>> & {
    skip?: boolean;
    refetchOnMountOrArgChange?: boolean | number;
} & {
    skip?: boolean;
    selectFromResult?: ((state: import("@reduxjs/toolkit/query/react").UseQueryStateDefaultResult<import("@reduxjs/toolkit/query").QueryDefinition<GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project[], "projectsApi", unknown>>) => R) | undefined;
}) | undefined) => R & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<GetProjectsArgs, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project[], "projectsApi", unknown>>;
}, useCreateProjectMutation: <R extends Record<string, any> = import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>>>(options?: {
    selectFromResult?: ((state: import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>>) => R) | undefined;
    fixedCacheKey?: string;
} | undefined) => readonly [(arg: CreateProjectInput) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>>, R & {
    originalArgs?: CreateProjectInput | undefined;
    reset: () => void;
}], useUpdateProjectMutation: <R extends Record<string, any> = import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>>>(options?: {
    selectFromResult?: ((state: import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>>) => R) | undefined;
    fixedCacheKey?: string;
} | undefined) => readonly [(arg: UpdateProjectInput) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateProjectInput, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", Project, "projectsApi", unknown>>, R & {
    originalArgs?: UpdateProjectInput | undefined;
    reset: () => void;
}], useDeleteProjectMutation: <R extends Record<string, any> = import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>>>(options?: {
    selectFromResult?: ((state: import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>>) => R) | undefined;
    fixedCacheKey?: string;
} | undefined) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>>, R & {
    originalArgs?: string | undefined;
    reset: () => void;
}], useArchiveProjectsMutation: <R extends Record<string, any> = import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>>>(options?: {
    selectFromResult?: ((state: import("@reduxjs/toolkit/query").MutationResultSelectorResult<import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>>) => R) | undefined;
    fixedCacheKey?: string;
} | undefined) => readonly [(arg: string[]) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string[], import("@reduxjs/toolkit/query").BaseQueryFn<string | import("@reduxjs/toolkit/query").FetchArgs, unknown, import("@reduxjs/toolkit/query").FetchBaseQueryError>, "Project", void, "projectsApi", unknown>>, R & {
    originalArgs?: string[] | undefined;
    reset: () => void;
}];
//# sourceMappingURL=projects-api-slice.d.ts.map