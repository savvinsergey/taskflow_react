import type {Project} from "contracts";
import { apiFetch } from "./api-fetch";

export async function getProjects(
  signal?: AbortSignal
): Promise<Project[]> {
  const response = await apiFetch('/projects',  { signal });

  if (!response.ok) {
    throw response;
  }

  return await response.json();
}
