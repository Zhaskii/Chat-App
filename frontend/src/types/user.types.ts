import type { UserDetails } from "./auth.types";

export interface UpdateUserRequest {
  email?: string;
  firstName?: string;
  lastName?: string;
}

export interface UserRecord {
  id?: string;
  _id?: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface UserResponse {
  success: boolean;
  message: string;
  data: UserRecord;
}

export function normalizeUserRecord(user: UserRecord): UserDetails {
  return {
    id: user.id ?? String(user._id ?? ""),
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
  };
}
