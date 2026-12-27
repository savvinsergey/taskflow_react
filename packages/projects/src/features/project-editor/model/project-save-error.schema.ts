import { z } from 'zod';
import {projectSnapshotSchema} from "./project-form.schema";

export const projectSaveErrorSchema = z.object({
  status: z.literal(409),
  data: z.object({
    fieldErrors: z.object({
      name: z.string(),
    }),
  }),
});

export const projectVersionConflictSchema = z.object({
  status: z.literal(409),
  data: z.object({
    code: z.literal('PROJECT_VERSION_CONFLICT'),
    message: z.string(),
    currentProject: projectSnapshotSchema
  }),
});
