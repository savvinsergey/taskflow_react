import type {Project} from "contracts";

export async function getProject(
  id: Project['id'],
  signal: AbortSignal
): Promise<Project> {
  const response = await fetch(`http://localhost:3001/api/projects/${id}`, { signal });

  if (!response.ok) {
    throw response;
  }

  return await response.json();
}
