export interface MessageSender {
  id: string;
  firstName: string;
  lastName: string;
}

export interface Message {
  id: string;
  content: string;
  sender: MessageSender;
  createdAt: string;
}

export interface ChatStats {
  totalUsers: number;
  totalMessages: number;
  onlineCount: number;
}

export interface MessagesResponse {
  success: boolean;
  message: string;
  data: Message[];
}

export interface ChatStatsResponse {
  success: boolean;
  message: string;
  data: ChatStats;
}
