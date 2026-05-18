import { Router } from "express";
import { isUser } from "../middleware/authentication.middleware";
import { validateInput } from "../middleware/validate-input";
import { UpdateUserSchema } from "./dto/update-user.dto";
import {
  getUserById,
  listUsers,
  removeUser,
  updateUserById,
} from "./users.controller";

const router = Router();

router.get("/", isUser, listUsers);
router.get("/:id", isUser, getUserById);
router.put("/:id", isUser, validateInput(UpdateUserSchema), updateUserById);
router.delete("/:id", isUser, removeUser);

export default router;
