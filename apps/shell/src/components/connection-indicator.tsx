import type { ConnectionStatus } from '../hooks/use-projects-socket';
import { MAX_RECONNECT_ATTEMPTS } from '../realtime/connection-config';

interface ConnectionIndicatorProps {
  status: ConnectionStatus;
  attempt: number;
  onReconnect: () => void;
}

const labels: Record<ConnectionStatus, string> = {
  connecting: 'Подключение…',
  connected: 'В сети',
  reconnecting: 'Переподключение',
  disconnected: 'Отключено',
  failed: 'Нет соединения',
};

export function ConnectionIndicator({
  status,
  attempt,
  onReconnect,
}: ConnectionIndicatorProps) {
  return (
    <div className={`connection-indicator connection-indicator--${status}`}>
      <span className="connection-indicator__status" role="status">
        {labels[status]}
        {status === 'reconnecting' && attempt > 0 &&
          ` (${attempt}/${MAX_RECONNECT_ATTEMPTS})`}
      </span>
      {status === 'failed' && (
        <button
          type="button"
          className="connection-indicator__retry"
          onClick={onReconnect}
        >
          Повторить
        </button>
      )}
    </div>
  );
}
