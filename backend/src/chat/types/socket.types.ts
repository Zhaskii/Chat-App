import { AuthenticatedUser } from "../../shared/utils/auth.util";
import { MessageResponse } from "./message.types";

export const GROUP_ROOM = "group";

export interface ServerToClientEvents {
  new_message: (message: MessageResponse) => void;
  user_online: (payload: { userId: string; onlineCount: number }) => void;
  user_offline: (payload: { userId: string; onlineCount: number }) => void;
}

export interface ClientToServerEvents {
  send_message: (
    payload: { content: string },
    callback?: (response: {
      success: boolean;
      message?: string;
      data?: MessageResponse;
    }) => void,
  ) => void;
}

export interface SocketData {
  user: AuthenticatedUser;
}
