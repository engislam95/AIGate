import { createAsyncThunk } from "@reduxjs/toolkit";

import { chatClient } from "./chat.client";

import type { ChatRequest, ChatResponse } from "./chat.types";

export const sendMessage = createAsyncThunk<
  ChatResponse,
  ChatRequest,
  { rejectValue: string }
>("chat/sendMessage", async (payload, { rejectWithValue }) => {
  try {
    return await chatClient.sendMessage(payload);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Failed to send message",
    );
  }
});
