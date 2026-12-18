import type { LoaderFunctionArgs } from 'react-router';
import {getProject} from "../api/get-project";

export async function projectLoader({
  params,
  request,
}: LoaderFunctionArgs) {
  if (!params.id) {
    throw new Response('Некорректный ID', {
      status: 400,
    });
  }

  return getProject(params.id, request.signal)
}
