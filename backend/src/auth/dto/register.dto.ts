import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.string().email("Invalid email address").trim().toLowerCase(),
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be at most 50 characters"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be at most 50 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
