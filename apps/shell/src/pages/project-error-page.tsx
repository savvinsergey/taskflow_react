import {
  isRouteErrorResponse, Link, useRevalidator,
  useRouteError,
} from 'react-router';

export function ProjectErrorPage() {
  const error = useRouteError();
  const revalidator = useRevalidator();
  const isRetrying = revalidator.state === 'loading';

  const canRetry = !isRouteErrorResponse(error) || ![400, 404].includes(error.status);

  const getErrorMessage = (error: unknown): string => {
    if (isRouteErrorResponse(error)) {
      switch (error.status) {
        case 400:
          return 'Некорректный идентификатор проекта';
        case 404:
          return 'Проект не найден';
        case 500:
          return 'Не удалось загрузить проект';
      }
    }

    return 'Произошла непредвиденная ошибка';
  }

  return (
    <>
      <div role="alert">
        { getErrorMessage(error) }
      </div>
      <Link to="/projects">Список проектов</Link>

      {canRetry && (
        <button
          type="button"
          disabled={isRetrying}
          onClick={() => void revalidator.revalidate()}
        >
          {isRetrying ? 'Загружаем…' : 'Попробовать снова'}
        </button>
      )}
    </>
  );
}
