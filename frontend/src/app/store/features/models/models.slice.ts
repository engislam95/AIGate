import { createSlice } from "@reduxjs/toolkit";

import { getModels } from "./models.actions";
import type { ModelResponse } from "./models.types";

interface ModelsState {
  models: ModelResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: ModelsState = {
  models: [],
  loading: false,
  error: null,
};

const modelsSlice = createSlice({
  name: "models",
  initialState,
  reducers: {
    clearModels: (state) => {
      state.models = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getModels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getModels.fulfilled, (state, action) => {
        state.loading = false;
        state.models = action.payload;
      })
      .addCase(getModels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to retrieve models";
      });
  },
});

export const { clearModels } = modelsSlice.actions;

export default modelsSlice.reducer;
