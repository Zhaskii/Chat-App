import type { UserDetails } from "../types/auth.types";

export function getAccessToken(): string | null {
  return localStorage.getItem("accessToken");
}

export function getStoredUser(): UserDetails | null {
  const raw = localStorage.getItem("user");
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as UserDetails;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}

export function setStoredUser(user: UserDetails): void {
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearAuth(): void {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
}
