import { io, type Socket } from 'socket.io-client';
import type { ServerToClientEvents } from 'contracts';
import { MAX_RECONNECT_ATTEMPTS } from './connection-config';

export type ProjectsSocket = Socket<
  ServerToClientEvents,
  Record<string, never>
>;

export const socket: ProjectsSocket = io(
  'http://localhost:3001',
  {
    autoConnect: false,
    withCredentials: true,
    reconnection: true,
    reconnectionAttempts: MAX_RECONNECT_ATTEMPTS,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 10000,
    randomizationFactor: 0.5,
    timeout: 10000,
  }
);
