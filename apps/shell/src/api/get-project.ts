import type {Project} from "contracts";
import { apiFetch } from "./api-fetch";

export async function getProject(
  id: Project['id'],
  signal: AbortSignal
): Promise<Project> {
  const response = await apiFetch(`/projects/${id}`, { signal });

  if (!response.ok) {
    throw response;
  }

  return await response.json();
}
