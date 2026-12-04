import {Project} from "../project";
import {expect} from "vitest";
import {screen} from "@testing-library/react";
import {HttpResponse} from "msw/http";

export type LoadingStatus = 'idle' | 'loading' | 'success' | 'error';

export async function getProjects(
  signal?: AbortSignal
): Promise<Project[]> {
  const response = await fetch('/api/projects',  { signal });

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return await response.json();
}
