import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchChatStats, fetchMessages } from "../api/chat.api";
import { connectSocket, disconnectSocket, getSocket } from "../lib/socket";
import type { ChatStats, Message } from "../types/chat.types";
import { chatKeys } from "./chat-keys";

export function useMessagesQuery() {
  return useQuery({
    queryKey: chatKeys.messages,
    queryFn: () => fetchMessages(),
  });
}

export function useChatStatsQuery() {
  return useQuery({
    queryKey: chatKeys.stats,
    queryFn: fetchChatStats,
  });
}

export function useChatSocket(token: string | null) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!token) {
      return;
    }

    const socket = connectSocket(token);

    const handleNewMessage = (message: Message) => {
      queryClient.setQueryData<Message[]>(chatKeys.messages, (current) => {
        if (!current) {
          return [message];
        }

        if (current.some((item) => item.id === message.id)) {
          return current;
        }

        return [...current, message];
      });

      queryClient.setQueryData<ChatStats>(chatKeys.stats, (current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          totalMessages: current.totalMessages + 1,
        };
      });
    };

    const handleOnlineCount = (onlineCount: number) => {
      queryClient.setQueryData<ChatStats>(chatKeys.stats, (current) => {
        if (!current) {
          return current;
        }

        return { ...current, onlineCount };
      });
    };

    socket.on("new_message", handleNewMessage);
    socket.on("user_online", ({ onlineCount }) => handleOnlineCount(onlineCount));
    socket.on("user_offline", ({ onlineCount }) => handleOnlineCount(onlineCount));

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("user_online");
      socket.off("user_offline");
      disconnectSocket();
    };
  }, [token, queryClient]);
}

export function useSendMessageMutation() {
  return useMutation({
    mutationFn: (content: string) =>
      new Promise<Message>((resolve, reject) => {
        const socket = getSocket();

        if (!socket?.connected) {
          reject(new Error("Not connected to chat server"));
          return;
        }

        socket.emit("send_message", { content }, (response) => {
          if (response?.success && response.data) {
            resolve(response.data);
            return;
          }

          reject(new Error(response?.message ?? "Failed to send message"));
        });
      }),
  });
}
