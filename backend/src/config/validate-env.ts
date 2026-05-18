import { z } from "zod";
import { EnvConfig, envSchema } from "./env.schema";

export const validateEnv = (): EnvConfig => {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const issues = error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("\n  ");
      console.error(`❌ Environment validation failed:\n  ${issues}`);
    }
    process.exit(1);
  }
};

export const env = validateEnv();
