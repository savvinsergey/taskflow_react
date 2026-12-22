import type { Project } from 'contracts';
import type { Project as PrismaProject } from '../../generated/prisma/client';

export function toProject(project: PrismaProject): Project {
  return {
    ...project,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  }
}
