import type {Project} from "contracts";

export async function getProjects(
  signal?: AbortSignal
): Promise<Project[]> {
  const response = await fetch('http://localhost:3001/api/projects',  { signal });

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return await response.json();
}
