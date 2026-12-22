import { RouteError } from './route-error';

export function NotFoundPage() {
  return (
    <RouteError
      code={404}
      title="Страница не найдена"
      description="Проверьте адрес страницы или перейдите к аналитике проектов."
    />
  );
}
