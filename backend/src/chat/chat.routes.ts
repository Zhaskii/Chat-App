import { Router } from "express";
import { isUser } from "../middleware/authentication.middleware";
import { validateInput } from "../middleware/validate-input";
import { validateQuery } from "../middleware/validate-query";
import {
  getGroupMessages,
  getStats,
  sendGroupMessage,
} from "./chat.controller";
import { GetMessagesQuerySchema } from "./dto/get-messages-query.dto";
import { SendMessageSchema } from "./dto/send-message.dto";

const router = Router();

router.use(isUser);

router.get("/stats", getStats);
router.get("/messages", validateQuery(GetMessagesQuerySchema), getGroupMessages);
router.post("/messages", validateInput(SendMessageSchema), sendGroupMessage);

export default router;
