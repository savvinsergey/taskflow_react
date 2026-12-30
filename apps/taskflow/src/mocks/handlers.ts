import { http, HttpResponse } from 'msw/http';
import { delay } from 'msw/utils/delay';
import {
  createProject,
  deleteProject,
  getProjectsSnapshot,
  massArchiveProjects,
  ProjectChanges,
  updateProject
} from "./projects-db";
import {PathParams} from "msw";
import type { Project } from 'contracts';

async function simulateNetworkDelay(): Promise<void> {
  if (import.meta.env.MODE !== 'test') {
    await delay(700);
  }
}

export const handlers = [
  http.get('/api/projects', async ({ request }) => {
    await simulateNetworkDelay();

    const url = new URL(request.url);
    const search = (
      url.searchParams.get('search') ?? ''
    ).trim().toLowerCase();

    return HttpResponse.json(
      getProjectsSnapshot().filter((project) =>
        project.name.toLowerCase().includes(search)
      )
    );
  }),

  http.post<PathParams, Pick<Project, "name" | "description">>('/api/projects', async ({ request }) => {
    await simulateNetworkDelay();

    const requestBody = await request.json();
    let { name, description } = requestBody;
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return HttpResponse.json(
          { message: 'Название не должно быть пустым' },
          { status: 400 }
        );
      }

      name = name.trim();
    }

    if (description !== undefined) {
      if (typeof description !== 'string') {
        return HttpResponse.json(
          { message: 'Описание должно быть строкой' },
          { status: 400 }
        );
      }

      description = description.trim();
    }

    if (!name) {
      return HttpResponse.json(
        { message: 'Имя должно быть не пустым' },
        { status: 400 }
      )
    }

    const nameExists = getProjectsSnapshot().some(
      (project) => project.name.toLowerCase() === name.toLowerCase()
    );

    if (nameExists) {
      return HttpResponse.json(
        {
          message: 'Проверьте поля формы',
          fieldErrors: {
            name: 'Проект с таким названием уже существует',
          },
        },
        { status: 409 }
      );
    }

    return HttpResponse.json(
      createProject(name, description),
      { status: 201 }
    );
  }),

  http.patch<{ id: string }, Partial<ProjectChanges>>('/api/projects/:id', async ({ request, params }) => {
    await simulateNetworkDelay();

    const body = await request.json();
    const changes: ProjectChanges = {};

    if (body.name !== undefined) {
      if (typeof body.name !== 'string' || !body.name.trim()) {
        return HttpResponse.json(
          { message: 'Название не должно быть пустым' },
          { status: 400 }
        );
      }

      changes.name = body.name.trim();
    }

    if (body.description !== undefined) {
      if (typeof body.description !== 'string') {
        return HttpResponse.json(
          { message: 'Описание должно быть строкой' },
          { status: 400 }
        );
      }

      changes.description = body.description.trim();
    }

    if (body.status !== undefined) {
      if (body.status !== 'active' && body.status !== 'archived') {
        return HttpResponse.json(
          { message: 'Некорректный статус' },
          { status: 400 }
        );
      }

      changes.status = body.status;
    }

    const updated = updateProject(params.id, changes);

    if (!updated) {
      return HttpResponse.json(
        { message: 'Проект не найден' },
        { status: 404 }
      );
    }

    return HttpResponse.json(updated);
  }),

  http.delete<{ id: string }>('/api/projects/:id', async ({ params }) => {
    await simulateNetworkDelay();

    const { id } = params;

    const deleted = deleteProject(id);

    if (!deleted) {
      return HttpResponse.json(
        { message: 'Проект не найден' },
        { status: 404 }
      );
    }

    return new HttpResponse(null, { status: 204 })
  }),

  http.post<PathParams, { ids: Project['id'][] } >('/api/projects/bulk-archive', async ({ request }) => {
    await simulateNetworkDelay();

    const { ids } = await request.json();

    if (!Array.isArray(ids) ||
        !ids.every((item) => typeof item === 'string')) {
      return HttpResponse.json(
        { message: 'Параметр должен быть массив строк' },
        { status: 400 }
      );
    }

    const existingIds = new Set(
      getProjectsSnapshot().map((project) => project.id)
    );

    if (!ids.every((id) => existingIds.has(id))) {
      return HttpResponse.json(
        { message: 'Один из проектов не найден' },
        { status: 404 }
      );
    }

    massArchiveProjects(ids);

    return new HttpResponse(null, { status: 204 })
  })
];
