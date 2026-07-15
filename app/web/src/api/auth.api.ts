import { api } from "@/lib/axios";
import type { ApiResponse } from "@/types/api.types";
import type { User } from "@/types/user.types";

export async function registerUser(): Promise<ApiResponse<User>> {
  const { data } = await api.post<ApiResponse<User>>("/api/users/auth/register");
  return data;
}

export async function fetchMe(): Promise<ApiResponse<User>> {
  const { data } = await api.get<ApiResponse<User>>("/api/users/auth/me");
  return data;
}
