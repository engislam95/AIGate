import { createAsyncThunk } from "@reduxjs/toolkit";

import { authClient } from "./auth.client";
import type {
  AuthMeResponse,
  LoginRequest,
  RegisterRequest,
  TokenResponse,
  User,
} from "./auth.types";

export const registerUser = createAsyncThunk<
  User,
  RegisterRequest,
  { rejectValue: string }
>("auth/register", async (payload, { rejectWithValue }) => {
  try {
    return await authClient.register(payload);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Registration failed",
    );
  }
});

export const loginUser = createAsyncThunk<
  TokenResponse,
  LoginRequest,
  { rejectValue: string }
>("auth/login", async (payload, { rejectWithValue }) => {
  try {
    return await authClient.login(payload);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.detail ?? "Login failed");
  }
});

export const getCurrentUser = createAsyncThunk<
  AuthMeResponse,
  void,
  { rejectValue: string }
>("auth/me", async (_, { rejectWithValue }) => {
  try {
    return await authClient.getMe();
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Failed to retrieve current user",
    );
  }
});
