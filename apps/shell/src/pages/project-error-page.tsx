import { isRouteErrorResponse, Link, useRevalidator, useRouteError } from 'react-router';
import { RouteError } from './route-error';

export function ProjectErrorPage() {
  const error = useRouteError();
  const revalidator = useRevalidator();
  const isRetrying = revalidator.state === 'loading';
  const code = isRouteErrorResponse(error) ? error.status : undefined;
  const canRetry = code !== 400 && code !== 404;

  const title = code === 400
    ? 'Некорректный идентификатор проекта'
    : code === 404
      ? 'Проект не найден'
      : 'Не удалось загрузить проект';

  return (
    <RouteError
      code={code}
      title={title}
      description={canRetry
        ? 'Попробуйте загрузить данные ещё раз через несколько секунд.'
        : 'Проверьте ссылку или выберите другой проект.'}
    >
      <Link className="project-page__back" to="/projects">Список проектов</Link>
      {canRetry && (
        <button
          className="project-page__button"
          type="button"
          disabled={isRetrying}
          aria-busy={isRetrying}
          onClick={() => void revalidator.revalidate()}
        >
          {isRetrying ? 'Загружаем…' : 'Попробовать снова'}
        </button>
      )}
    </RouteError>
  );
}
