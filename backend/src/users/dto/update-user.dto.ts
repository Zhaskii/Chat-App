import { z } from "zod";

export const UpdateUserSchema = z.object({
  email: z.string().email("Invalid email address").optional(),
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be at most 50 characters")
    .optional(),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be at most 50 characters")
    .optional(),
}).strict();

export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;
