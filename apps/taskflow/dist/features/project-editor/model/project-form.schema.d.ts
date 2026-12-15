import { z } from 'zod';
export declare const projectFormSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
export type ProjectFormValues = z.infer<typeof projectFormSchema>;
//# sourceMappingURL=project-form.schema.d.ts.map