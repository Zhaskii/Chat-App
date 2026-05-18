export interface MessageSender {
  id: string;
  firstName: string;
  lastName: string;
}

export interface MessageResponse {
  id: string;
  content: string;
  sender: MessageSender;
  createdAt: Date;
}
