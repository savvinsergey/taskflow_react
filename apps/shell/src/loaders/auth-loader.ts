import { redirect } from 'react-router';
import type { LoaderFunctionArgs } from 'react-router';
import { getCurrentUser } from '../api/auth-api';

export async function authLoader({
 request,
}: LoaderFunctionArgs) {
  try {
    return  await getCurrentUser(request.signal);
  } catch(error) {
    if (error instanceof Response && error.status === 401) {
      const url = new URL(request.url);
      const returnTo = url.pathname + url.search;
      const params = new URLSearchParams({ returnTo });

      throw redirect(`/login?${params}`);
    }

    throw error;
  }
}
