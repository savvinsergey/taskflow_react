import { z } from 'zod';

export const projectFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Введите название проекта')
    .max(100, 'Не более 100 символов'),
  description: z
    .string()
    .trim()
    .max(1000, 'Не более 1000 символов'),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

export const projectSnapshotSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  version: z.number().int().positive(),
});

export type ProjectSnapshot = z.infer<
  typeof projectSnapshotSchema
>;
