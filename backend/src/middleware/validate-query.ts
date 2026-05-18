import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedData = schema.parse(req.query);
      req.query = validatedData as typeof req.query;
      next();
    } catch (error: unknown) {
      const zodError = error as { errors?: unknown };
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: zodError.errors,
      });
    }
  };
};
