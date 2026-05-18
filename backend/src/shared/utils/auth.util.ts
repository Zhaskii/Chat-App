import { User } from "../../users/entities/user.entity";
import { verifyToken } from "./jwt.util";

export interface AuthenticatedUser {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
}

export async function authenticateToken(
  token: string | undefined,
): Promise<AuthenticatedUser | null> {
  if (!token) {
    return null;
  }

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.userId).select(
      "email firstName lastName",
    );

    if (!user) {
      return null;
    }

    return {
      userId: user._id.toString(),
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  } catch {
    return null;
  }
}
