import { createSlice } from "@reduxjs/toolkit";

import { sendMessage } from "./chat.actions";

interface ChatState {
  loading: boolean;
  error: string | null;
}

const initialState: ChatState = {
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    clearChatError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to send message";
      });
  },
});

export const { clearChatError } = chatSlice.actions;

export default chatSlice.reducer;
