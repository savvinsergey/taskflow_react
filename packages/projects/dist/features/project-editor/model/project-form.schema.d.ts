import { z } from 'zod';
export declare const projectFormSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
export type ProjectFormValues = z.infer<typeof projectFormSchema>;
export declare const projectSnapshotSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strip>;
export type ProjectSnapshot = z.infer<typeof projectSnapshotSchema>;
//# sourceMappingURL=project-form.schema.d.ts.map