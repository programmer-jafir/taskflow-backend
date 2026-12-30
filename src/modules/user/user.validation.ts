import { z } from "zod";

export const createUserSchema = z.object({
    name: z
        .string({ error: "name much be text, 1-255 characters" })
        .trim()
        .min(1, { error: "name much be text, 1-255 characters" })
        .max(255, { error: "name much be text, 1-255 characters" }),
    age: z
        .int({ error: "age much be a whole number, 0 or more" })
        .min(0, { error: "age much be a whole number, 0 or more" }),
    email: z
        .email({ error: "email is not valid" })
        .max(255, { error: "email is not valid" })
        .toLowerCase(),
    phone: z.string().trim().min(6).optional(),
});

export const updateUserSchema = createUserSchema
    .exactPartial()
    .refine((data) => Object.keys(data).length > 0, {
        error: "Send at last one field to update",
    });

export type CreateUserInputType = z.infer<typeof createUserSchema>;
export type UpdateUserInputType = z.infer<typeof updateUserSchema>;
