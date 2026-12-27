import {
  createApi,
} from '@reduxjs/toolkit/query/react';

import type { Project } from 'contracts';
import {CreateProjectInput, UpdateProjectInput} from "./projects-api-types";
import {dynamicBaseQuery} from "../../../shared/api";
import type { AppDependencies } from '../../../shared/config';

export interface GetProjectsArgs {
  search: string;
}

export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: dynamicBaseQuery,
  tagTypes: ['Project'],
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], GetProjectsArgs>({
      providesTags: [{ type: 'Project', id: 'LIST' }],

      query: ({ search }) => ({
        url: 'projects',
        params: { search },
      }),

      async onCacheEntryAdded(
        _args,
        { dispatch, extra, cacheEntryRemoved }
      ) {
        const events = (extra as AppDependencies).events;

        if (!events) {
          return;
        }

        const unsubscribe = events.subscribe(() => {
          dispatch(
            projectsApi.util.invalidateTags([
              { type: 'Project', id: 'LIST' },
            ])
          );
        });

        try {
          await cacheEntryRemoved;
        } finally {
          unsubscribe();
        }
      },
    }),
    createProject: builder.mutation<Project, CreateProjectInput>({
      query: (body) => ({
        url: 'projects',
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, error) =>
        error ? [] : [{ type: 'Project', id: 'LIST' }],
    }),
    updateProject: builder.mutation<Project, UpdateProjectInput>({
      query: ({ id, version, changes }) => ({
        url: `projects/${id}`,
        method: 'PATCH',
        body: {
          ...changes,
          version
        },
      }),
      invalidatesTags: (_result, error) =>
        error ? [] : [{ type: 'Project', id: 'LIST' }],
    }),
    deleteProject: builder.mutation<void, Project['id']>({
      query: (id) => ({
        url: `projects/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, error) =>
        error ? [] : [{ type: 'Project', id: 'LIST' }],
    }),
    archiveProjects: builder.mutation<void, Project['id'][]>({
      query: (ids) => ({
        url: `projects/bulk-archive`,
        method: 'POST',
        body: { ids }
      }),
      async onQueryStarted(ids, { dispatch, getState, queryFulfilled }) {
        const selectedIds = new Set(ids);

        const cachedArgs = projectsApi.util.selectCachedArgsForQuery(
          getState(),
          'getProjects'
        );

        const patches = cachedArgs.map((args) =>
          dispatch(
            projectsApi.util.updateQueryData(
              'getProjects',
              args,
              (draft) => {
                draft.forEach((project) => {
                  if (selectedIds.has(project.id)) {
                    project.status = 'archived';
                  }
                });
              }
            )
          )
        )

        try {
          await queryFulfilled;
        } catch {
          patches.forEach(patch => patch.undo());
        }
      },
      invalidatesTags: (_result, error) =>
        error ? [] : [{ type: 'Project', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  useArchiveProjectsMutation,
} = projectsApi;
