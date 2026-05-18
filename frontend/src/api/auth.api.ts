import axiosInstance from "../lib/axios.instance";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types";

export async function loginUser(data: LoginRequest) {
  const response = await axiosInstance.post<LoginResponse>("/api/auth/login", data);
  return response.data;
}

export async function registerUser(data: RegisterRequest) {
  const response = await axiosInstance.post<RegisterResponse>(
    "/api/auth/register",
    data,
  );
  return response.data;
}
