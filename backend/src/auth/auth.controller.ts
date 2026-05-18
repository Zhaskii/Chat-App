import { Request, Response } from "express";
import { registerUser, loginUser } from "./auth.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";

export async function register(req: Request, res: Response) {
  try {
    const result = await registerUser(req.body);
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: message,
    });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const result = await loginUser(req.body);
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: message,
    });
  }
}
