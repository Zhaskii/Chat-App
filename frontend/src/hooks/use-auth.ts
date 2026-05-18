import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "../api/auth.api";
import { setStoredUser } from "../lib/auth";
import type { LoginRequest, RegisterRequest } from "../types/auth.types";

export function useLoginMutation() {
  return useMutation({
    mutationFn: (data: LoginRequest) => loginUser(data),
    onSuccess: (data) => {
      const user = data.userDetails as typeof data.userDetails & {
        _id?: string;
      };

      const userDetails = {
        id: user.id ?? user._id ?? "",
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      };

      localStorage.setItem("accessToken", data.accessToken);
      setStoredUser(userDetails);
    },
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => registerUser(data),
  });
}
