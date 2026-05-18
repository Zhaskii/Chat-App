import { z } from "zod";

export const envSchema = z.object({
  PORT: z.string().transform(Number).default("5000"),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  MONGO_URI: z
    .string()
    .url("MONGO_URI must be a valid MongoDB connection string"),
  JWT_SECRET: z.string().min(1, "JWT is required"),
  FRONTEND_ORIGIN: z.string().url("FRONTEND_ORIGIN must be a valid URL"),
});

export type EnvConfig = z.infer<typeof envSchema>;
