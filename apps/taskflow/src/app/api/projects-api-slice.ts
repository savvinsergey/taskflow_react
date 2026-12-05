import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

import type { Project } from '../project';

interface GetProjectsArgs {
  search: string;
}

export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: new URL('/api/', window.location.origin).href,
  }),
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], GetProjectsArgs>({
      query: ({ search }) => ({
        url: 'projects',
        params: { search },
      })
    }),
  }),
});

export const { useGetProjectsQuery } = projectsApi;
