import { apiClient } from "../../../api/apiClient";

import type { ChatRequest, ChatResponse } from "./chat.types";

export const chatClient = {
  sendMessage: async (payload: ChatRequest): Promise<ChatResponse> => {
    const { data } = await apiClient.post<ChatResponse>(
      "/chat/completions",
      payload,
    );

    return data;
  },
};