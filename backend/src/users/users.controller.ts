import { Request, Response } from "express";
import { Types } from "mongoose";
import {
  findAllUsers,
  findUserById,
  updateUser,
  deleteUser,
} from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";

function isSameUser(
  currentUserId: string | undefined,
  targetId: string,
): boolean {
  if (
    !currentUserId ||
    !Types.ObjectId.isValid(currentUserId) ||
    !Types.ObjectId.isValid(targetId)
  ) {
    return false;
  }
  return new Types.ObjectId(currentUserId).equals(targetId);
}

export async function listUsers(req: Request, res: Response) {
  try {
    const users = await findAllUsers();
    return res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("List users error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve users",
      error: message,
    });
  }
}

export async function getUserById(req: Request, res: Response) {
  try {
    const user = await findUserById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Get user error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve user",
      error: message,
    });
  }
}

export async function updateUserById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.userId;

    if (!isSameUser(currentUserId, id)) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own profile",
      });
    }

    const result = await updateUser(id, req.body);
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Update user error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update user",
      error: message,
    });
  }
}

export async function removeUser(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.userId;

    if (!isSameUser(currentUserId, id)) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own profile",
      });
    }
    const result = await deleteUser(req.params.id);
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Delete user error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: message,
    });
  }
}
