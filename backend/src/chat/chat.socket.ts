import { Server } from "socket.io";
import { authenticateToken } from "../shared/utils/auth.util";
import { sendMessage } from "./chat.service";
import {
  ClientToServerEvents,
  GROUP_ROOM,
  ServerToClientEvents,
  SocketData,
} from "./types/socket.types";

const onlineUsers = new Map<string, Set<string>>();

function addOnlineUser(userId: string, socketId: string) {
  if (!onlineUsers.has(userId)) {
    onlineUsers.set(userId, new Set());
  }
  onlineUsers.get(userId)!.add(socketId);
}

function removeOnlineUser(userId: string, socketId: string) {
  const sockets = onlineUsers.get(userId);
  if (!sockets) {
    return;
  }

  sockets.delete(socketId);

  if (sockets.size === 0) {
    onlineUsers.delete(userId);
  }
}

function getOnlineCount(): number {
  return onlineUsers.size;
}

export function initializeChatSocket(
  io: Server<ClientToServerEvents, ServerToClientEvents, object, SocketData>,
) {
  io.use(async (socket, next) => {
    const token =
      socket.handshake.auth?.token ||
      socket.handshake.headers.authorization?.split(" ")[1];

    const user = await authenticateToken(token);

    if (!user) {
      return next(new Error("Unauthorized"));
    }

    socket.data.user = user;
    next();
  });

  io.on("connection", (socket) => {
    const { user } = socket.data;
    const userId = user.userId;

    addOnlineUser(userId, socket.id);
    socket.join(GROUP_ROOM);

    io.emit("user_online", { userId, onlineCount: getOnlineCount() });

    socket.on("send_message", async ({ content }, callback) => {
      try {
        if (!content?.trim()) {
          callback?.({ success: false, message: "Message cannot be empty" });
          return;
        }

        const result = await sendMessage(userId, content.trim());

        if (!result.body.success || !("data" in result.body) || !result.body.data) {
          callback?.({ success: false, message: result.body.message });
          return;
        }

        const message = result.body.data;
        io.to(GROUP_ROOM).emit("new_message", message);

        callback?.({ success: true, data: message });
      } catch (error) {
        console.error("Send message socket error:", error);
        callback?.({ success: false, message: "Failed to send message" });
      }
    });

    socket.on("disconnect", () => {
      removeOnlineUser(userId, socket.id);
      io.emit("user_offline", { userId, onlineCount: getOnlineCount() });
    });
  });
}

export function getOnlineUsersCount(): number {
  return getOnlineCount();
}
