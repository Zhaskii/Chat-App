import axiosInstance from "../lib/axios.instance";
import type { ChatStatsResponse, MessagesResponse } from "../types/chat.types";

export async function fetchMessages(page = 1, limit = 30) {
  const response = await axiosInstance.get<MessagesResponse>("/api/chat/messages", {
    params: { page, limit },
  });
  return response.data.data;
}

export async function fetchChatStats() {
  const response = await axiosInstance.get<ChatStatsResponse>("/api/chat/stats");
  return response.data.data;
}
