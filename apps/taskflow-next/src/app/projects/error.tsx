'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

interface ProjectsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProjectsError({
                                        reset,
                                      }: ProjectsErrorProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <section aria-busy={isPending}>
      <h2>Не удалось загрузить проекты</h2>

      <p role="alert">
        Сервис временно недоступен. Попробуйте ещё раз.
      </p>

      <button
        type="button"
        disabled={isPending}
        onClick={handleRetry}
      >
        {isPending ? 'Повторяем…' : 'Повторить'}
      </button>
    </section>
  );
}
