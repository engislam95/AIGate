import { createSlice } from "@reduxjs/toolkit";

import {
  getProviders,
  createProvider,
  configureProvider,
  getConfigurations,
  removeProviderConfiguration,
} from "./providers.actions";
import type { ProviderResponse, UserProviderResponse } from "./providers.types";

interface ProvidersState {
  providers: ProviderResponse[];
  configurations: UserProviderResponse[];
  error: string | null;
  loading: boolean;
}

const initialState: ProvidersState = {
  providers: [],
  configurations: [],
  error: null,
  loading: false,
};

const providersSlice = createSlice({
  name: "providers",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Create Provider
      .addCase(createProvider.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProvider.fulfilled, (state, action) => {
        state.loading = false;
        state.providers.push(action.payload);
      })
      .addCase(createProvider.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to create provider";
      })

      // Configure Provider
      .addCase(configureProvider.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(configureProvider.fulfilled, (state, action) => {
        const index = state.configurations.findIndex(
          (item) => item.provider_id === action.payload.provider_id,
        );

        if (index !== -1) {
          state.configurations[index] = action.payload;
        } else {
          state.configurations.push(action.payload);
        }
      })
      .addCase(configureProvider.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to configure provider";
      })

      // get providers
      .addCase(getProviders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProviders.fulfilled, (state, action) => {
        state.providers = action.payload;
        state.loading = false;
      })
      .addCase(getProviders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to retrieve providers";
      })

      // get provider configuration
      .addCase(getConfigurations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getConfigurations.fulfilled, (state, action) => {
        state.loading = false;
        state.configurations = action.payload;
      })
      .addCase(getConfigurations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to retrieve configurations";
      })

      // remove provider configuration
      .addCase(removeProviderConfiguration.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeProviderConfiguration.fulfilled, (state, action) => {
        state.loading = false;
        state.configurations = state.configurations.filter(
          (config) => config.provider_id !== action.payload,
        );
      })
      .addCase(removeProviderConfiguration.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Failed to remove provider configuration";
      });
  },
});

export default providersSlice.reducer;
