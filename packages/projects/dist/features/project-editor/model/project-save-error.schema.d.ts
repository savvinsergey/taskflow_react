import { z } from 'zod';
export declare const projectSaveErrorSchema: z.ZodObject<{
    status: z.ZodLiteral<409>;
    data: z.ZodObject<{
        fieldErrors: z.ZodObject<{
            name: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const projectVersionConflictSchema: z.ZodObject<{
    status: z.ZodLiteral<409>;
    data: z.ZodObject<{
        code: z.ZodLiteral<"PROJECT_VERSION_CONFLICT">;
        message: z.ZodString;
        currentProject: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=project-save-error.schema.d.ts.map