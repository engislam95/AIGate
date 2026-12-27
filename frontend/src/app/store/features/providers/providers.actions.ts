import { createAsyncThunk } from "@reduxjs/toolkit";

import { providersClient } from "./providers.client";

import type {
  CreateProvider,
  ProviderResponse,
  ConfigureProvider,
  UserProviderResponse,
} from "./providers.types";

export const createProvider = createAsyncThunk<
  ProviderResponse,
  CreateProvider,
  { rejectValue: string }
>("providers/create", async (payload, { rejectWithValue }) => {
  try {
    return await providersClient.createProvider(payload);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Failed to create provider",
    );
  }
});

export const getProviders = createAsyncThunk<
  ProviderResponse[],
  void,
  { rejectValue: string }
>("providers/getAll", async (_, { rejectWithValue }) => {
  try {
    return await providersClient.getProviders();
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Failed to retrieve providers",
    );
  }
});

export const configureProvider = createAsyncThunk<
  UserProviderResponse,
  ConfigureProvider,
  { rejectValue: string }
>("providers/configure", async (payload, { rejectWithValue }) => {
  try {
    return await providersClient.configureProvider(payload);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Failed to configure provider",
    );
  }
});

export const getConfigurations = createAsyncThunk<
  UserProviderResponse[],
  void,
  { rejectValue: string }
>("providers/getConfigurations", async (_, { rejectWithValue }) => {
  try {
    return await providersClient.getConfigurations();
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ??
        "Failed to retrieve provider configurations",
    );
  }
});

export const removeProviderConfiguration = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("providers/removeConfiguration", async (providerId, { rejectWithValue }) => {
  try {
    await providersClient.removeConfiguration(providerId);
    return providerId;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to remove provider configuration",
    );
  }
});
