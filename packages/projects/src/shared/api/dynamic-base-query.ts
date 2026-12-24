import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query';

import type { AppDependencies } from '../config';

export const dynamicBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const { apiUrl } = api.extra as AppDependencies;

  const baseQuery = fetchBaseQuery({
    baseUrl: apiUrl,
    credentials: 'include',
  });

  return baseQuery(args, api, extraOptions);
};
