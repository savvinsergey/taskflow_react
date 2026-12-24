import { z } from 'zod';
export declare const projectSaveErrorSchema: z.ZodObject<{
    status: z.ZodLiteral<409>;
    data: z.ZodObject<{
        fieldErrors: z.ZodObject<{
            name: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=project-save-error.schema.d.ts.map