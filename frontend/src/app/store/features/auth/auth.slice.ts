import { createSlice } from "@reduxjs/toolkit";

import { getCurrentUser, loginUser, registerUser } from "./auth.actions";
import { authStorage } from "./auth.storage";
import type { AuthMeResponse } from "./auth.types";

interface AuthState {
  accessToken: string | null;
  user: AuthMeResponse | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "checking" | "succeeded" | "failed";
  error: string | null;
}

const savedToken = authStorage.getToken();

const initialState: AuthState = {
  accessToken: savedToken,
  user: null,
  isAuthenticated: false,
  status: savedToken ? "checking" : "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    logout: (state) => {
      authStorage.clearToken();
      state.accessToken = null;
      state.user = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Registration failed";
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        authStorage.setToken(action.payload.access_token);

        state.accessToken = action.payload.access_token;
        state.user = null;
        state.isAuthenticated = false;
        state.status = "checking";
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Login failed";
      })

      // Current user
      .addCase(getCurrentUser.pending, (state) => {
        state.status = "checking";
        state.error = null;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.status = "succeeded";
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.user = null;
        state.isAuthenticated = false;
        state.status = "failed";
        state.error = action.payload ?? "Failed to retrieve current user";
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
