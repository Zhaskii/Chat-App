import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteUserById,
  fetchUserById,
  updateUserById,
} from "../api/users.api";
import { setStoredUser } from "../lib/auth";
import type { UpdateUserRequest } from "../types/user.types";
import { userKeys } from "./user-keys";
import { chatKeys } from "./chat-keys";

export function useUserQuery(userId: string | undefined) {
  return useQuery({
    queryKey: userKeys.detail(userId ?? ""),
    queryFn: () => fetchUserById(userId!),
    enabled: Boolean(userId),
  });
}

export function useUpdateUserMutation(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateUserRequest) => updateUserById(userId, data),
    onSuccess: (user) => {
      setStoredUser(user);
      queryClient.setQueryData(userKeys.detail(userId), user);
      queryClient.invalidateQueries({ queryKey: chatKeys.stats });
    },
  });
}

export function useDeleteUserMutation(userId: string) {
  return useMutation({
    mutationFn: () => deleteUserById(userId),
  });
}
