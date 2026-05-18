import { NextFunction, Request, Response } from "express";
import { authenticateToken } from "../shared/utils/auth.util";

async function authenticate(
  req: Request,
  res: Response,
): Promise<boolean> {
  const token = req.headers.authorization?.split(" ")[1];
  const user = await authenticateToken(token);

  if (!user) {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
    return false;
  }

  req.user = {
    userId: user.userId,
    email: user.email,
  };

  return true;
}

export const isUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!(await authenticate(req, res))) {
    return;
  }
  next();
};

