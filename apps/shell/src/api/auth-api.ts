import type { CurrentUser } from 'contracts';
import {apiFetch} from "./api-fetch";

export interface LoginCredentials {
  email: string;
  password: string;
}

export async function login(
  credentials: LoginCredentials
): Promise<void> {
  const response = await apiFetch(`/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw response;
  }
}

export async function getCurrentUser(
  signal?: AbortSignal
): Promise<CurrentUser> {
  const response = await apiFetch(`/auth/me`, { signal });

  if (!response.ok) {
    throw response;
  }

  return await response.json();
}

export async function logout(): Promise<void> {
  const response= await apiFetch(`/auth/logout`,  {method: 'POST'});

  if (!response.ok) {
    throw response;
  }
}
