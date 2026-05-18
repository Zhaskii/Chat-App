import { io, type Socket } from "socket.io-client";
import type { Message } from "../types/chat.types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

interface ServerToClientEvents {
  new_message: (message: Message) => void;
  user_online: (payload: { userId: string; onlineCount: number }) => void;
  user_offline: (payload: { userId: string; onlineCount: number }) => void;
}

interface ClientToServerEvents {
  send_message: (
    payload: { content: string },
    callback?: (response: {
      success: boolean;
      message?: string;
      data?: Message;
    }) => void,
  ) => void;
}

let socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

export function connectSocket(token: string) {
  if (socket?.connected) {
    return socket;
  }

  if (socket) {
    socket.disconnect();
  }

  socket = io(API_URL, {
    auth: { token },
  });

  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
