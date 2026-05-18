export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface UserDetails {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  accessToken: string;
  userDetails: UserDetails;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: UserDetails;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: unknown;
}
