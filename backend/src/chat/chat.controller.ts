import { Request, Response } from "express";
import { getChatStats, getMessages, sendMessage } from "./chat.service";
import { getOnlineUsersCount } from "./chat.socket";
import { GetMessagesQueryDto } from "./dto/get-messages-query.dto";
import { SendMessageDto } from "./dto/send-message.dto";

export async function getGroupMessages(req: Request, res: Response) {
  try {
    const result = await getMessages(
      req.query as unknown as GetMessagesQueryDto,
    );
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Get messages error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve messages",
      error: message,
    });
  }
}

export async function sendGroupMessage(req: Request, res: Response) {
  try {
    const { content } = req.body as SendMessageDto;
    const result = await sendMessage(req.user!.userId, content);
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Send message error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: message,
    });
  }
}

export async function getStats(req: Request, res: Response) {
  try {
    const stats = await getChatStats(getOnlineUsersCount());
    return res.status(200).json({
      success: true,
      message: "Chat stats retrieved successfully",
      data: stats,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Get chat stats error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve chat stats",
      error: message,
    });
  }
}
