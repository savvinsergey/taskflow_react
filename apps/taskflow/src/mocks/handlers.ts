import { http, HttpResponse } from 'msw/http';
import { delay } from 'msw/utils/delay';
import { projects } from '../app/projects.mock';

export const handlers = [
  http.get('/api/projects', async ({ request }) => {
    await delay(700);

    const url = new URL(request.url);
    const search = (
      url.searchParams.get('search') ?? ''
    ).trim().toLowerCase();

    return HttpResponse.json(
      projects.filter((project) =>
        project.name.toLowerCase().includes(search)
      )
    );

    /* return HttpResponse.json(
      { message: 'Сервис временно недоступен' },
      { status: 500 }
    ) */;
  }),
];
