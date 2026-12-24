import { z } from 'zod';

export const projectSaveErrorSchema = z.object({
  status: z.literal(409),
  data: z.object({
    fieldErrors: z.object({
      name: z.string(),
    }),
  }),
});
