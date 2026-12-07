import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

import type { Project } from '../project';
import {CreateProjectInput, UpdateProjectInput} from "./projects-api-types";

interface GetProjectsArgs {
  search: string;
}

export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: new URL('/api/', window.location.origin).href,
  }),
  tagTypes: ['Project'],
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], GetProjectsArgs>({
      providesTags: [{ type: 'Project', id: 'LIST' }],
      query: ({ search }) => ({
        url: 'projects',
        params: { search },
      })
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
      query: ({ id, changes }) => ({
        url: `projects/${id}`,
        method: 'PATCH',
        body: changes,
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
