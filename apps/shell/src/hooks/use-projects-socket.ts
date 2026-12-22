import {useEffect, useState} from "react";
import {socket} from "../realtime/socket";

export type ConnectionStatus =
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'disconnected'
  | 'failed';

export function useProjectsSocket() {
  const [status, setStatus] = useState<ConnectionStatus>('connecting');
  const [attempt, setAttempt] = useState(0);
  const reconnect = () => {
    if (status !== 'failed') return;

    setAttempt(0);
    setStatus('connecting');

    socket.connect();
  };

  useEffect(() => {
    const handleConnect = () => {
      console.log('Подключено:', socket.id, 'восстановлено:', socket.recovered);
      setAttempt(0);
      setStatus('connected');
    }

    const handleDisconnect = () => {
      console.log('Отключено:', socket.id);
      setStatus(socket.active ? 'reconnecting' : 'disconnected');
    }

    const handleConnectError = (error: Error) => {
      console.error(error.message);

      setStatus(socket.active ? 'reconnecting' : 'failed');
    };

    const handleReconnectAttempt = (attempt: number) => {
      setAttempt(attempt);
      setStatus('reconnecting');
    }

    const handleReconnectFailed = () => {
      setStatus('failed');
    }

    socket.on('connect', handleConnect)
    socket.on('disconnect', handleDisconnect)
    socket.on('connect_error', handleConnectError);

    socket.io.on('reconnect_attempt', handleReconnectAttempt);
    socket.io.on('reconnect_failed', handleReconnectFailed);

    socket.connect();

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);

      socket.io.off('reconnect_attempt', handleReconnectAttempt);
      socket.io.off('reconnect_failed', handleReconnectFailed);

      socket.disconnect();
    };
  }, []);

  return {
    status,
    attempt,
    reconnect
  } as const;
}
