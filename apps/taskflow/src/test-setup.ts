import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { beforeEach, beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './mocks/server';
import {resetProjectsDb} from "./mocks/projects-db";

beforeEach(() => {
  resetProjectsDb();
});

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
