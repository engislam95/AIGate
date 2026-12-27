import { createAsyncThunk } from "@reduxjs/toolkit";

import { modelsClient } from "./models.client";

import type { ModelResponse } from "./models.types";

export const getModels = createAsyncThunk<
  ModelResponse[],
  number,
  { rejectValue: string }
>("models/getModels", async (providerId, { rejectWithValue }) => {
  try {
    return await modelsClient.getModels(providerId);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Failed to retrieve models",
    );
  }
});