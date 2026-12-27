import { apiClient } from "../../../api/apiClient";

import type {
  AuthMeResponse,
  LoginRequest,
  RegisterRequest,
  TokenResponse,
  User,
} from "./auth.types";

export const authClient = {
  register: async (payload: RegisterRequest): Promise<User> => {
    const { data } = await apiClient.post<User>("/auth/register", payload);

    return data;
  },

  login: async (payload: LoginRequest): Promise<TokenResponse> => {
    const { data } = await apiClient.post<TokenResponse>(
      "/auth/login",
      payload,
    );

    return data;
  },

  getMe: async (): Promise<AuthMeResponse> => {
    const { data } = await apiClient.get<AuthMeResponse>("/auth/me");

    return data;
  },
};
