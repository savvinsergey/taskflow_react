import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { ConnectionIndicator } from './connection-indicator';
import { MAX_RECONNECT_ATTEMPTS } from '../realtime/connection-config';

it('показывает счётчик с первой попытки переподключения', () => {
  const props = { status: 'reconnecting', onReconnect: vi.fn() } as const;
  const { rerender } = render(<ConnectionIndicator {...props} attempt={0} />);
  expect(screen.getByRole('status')).toHaveTextContent(/^Переподключение$/);

  rerender(<ConnectionIndicator {...props} attempt={1} />);
  expect(screen.getByRole('status')).toHaveTextContent(`(1/${MAX_RECONNECT_ATTEMPTS})`);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('позволяет повторить подключение после ошибки и скрывает кнопку при подключении', async () => {
  const user = userEvent.setup();
  const props = { attempt: 0, onReconnect: vi.fn() };
  const { rerender } = render(<ConnectionIndicator {...props} status="failed" />);
  expect(screen.getByRole('status')).toHaveTextContent('Нет соединения');
  await user.click(screen.getByRole('button', { name: 'Повторить' }));
  expect(props.onReconnect).toHaveBeenCalledTimes(1);

  rerender(<ConnectionIndicator {...props} status="connected" />);
  expect(screen.getByRole('status')).toHaveTextContent('В сети');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
