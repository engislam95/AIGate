import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { sendMessage } from "../store/features/chat/chat.actions";
import { clearChatError } from "../store/features/chat/chat.slice";

export function useChat() {
  const dispatch = useAppDispatch();
  const chat = useAppSelector((state) => state.chat);

  const submitMessage = useCallback(
    (payload: Parameters<typeof sendMessage>[0]) =>
      dispatch(sendMessage(payload)),
    [dispatch],
  );

  const resetError = useCallback(() => dispatch(clearChatError()), [dispatch]);

  return {
    sendMessage: submitMessage,
    loading: chat.loading,
    error: chat.error,
    clearError: resetError,
  };
}
