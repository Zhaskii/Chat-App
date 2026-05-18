import axiosInstance from "../lib/axios.instance";
import type { UpdateUserRequest, UserResponse } from "../types/user.types";
import { normalizeUserRecord } from "../types/user.types";
import type { UserDetails } from "../types/auth.types";

export async function fetchUserById(id: string): Promise<UserDetails> {
  const response = await axiosInstance.get<UserResponse>(`/api/users/${id}`);
  return normalizeUserRecord(response.data.data);
}

export async function updateUserById(
  id: string,
  data: UpdateUserRequest,
): Promise<UserDetails> {
  const response = await axiosInstance.put<UserResponse>(`/api/users/${id}`, data);
  return normalizeUserRecord(response.data.data);
}

export async function deleteUserById(id: string): Promise<void> {
  await axiosInstance.delete(`/api/users/${id}`);
}
