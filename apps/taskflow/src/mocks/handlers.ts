import { http, HttpResponse } from 'msw/http';
import { delay } from 'msw/utils/delay';
import { projects } from '../app/projects.mock';

export const handlers = [
  http.get('/api/projects', async () => {
    await delay(700);

    return HttpResponse.json(projects);

    /* return HttpResponse.json(
      { message: 'Сервис временно недоступен' },
      { status: 500 }
    ) */;
  }),
];
