import type { APIRequestContext } from '@playwright/test';
import type { Project } from 'contracts';

const PROJECTS_URL = 'http://localhost:3001/api/projects';

export class ProjectsApi {
  constructor(
    private readonly request: APIRequestContext
  ) {}

  async create(
    data: Pick<Project, 'name' | 'description'>
  ): Promise<Project> {
    const response = await this.request.post<Project>(PROJECTS_URL, { data });

    if (response.status() !== 201) {
      throw new Error(`Failed to create project: ${response.status()}`);
    }

    return await response.json();
  }

  async delete(id: Project['id']): Promise<void> {
    const response = await this.request.delete(`${PROJECTS_URL}/${id}`);

    if (response.status() !== 204 && response.status() !== 404) {
      throw new Error(`Failed to delete project: ${response.status()}`);
    }
  }
}
