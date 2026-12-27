import { useEffect, useState } from "react";

import { useProviders } from "../../../app/hooks/useProviders";
import { useModels } from "../../../app/hooks/useModels";
import { useChat } from "../../../app/hooks/useChat";

export interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

export function useChatPage() {
  const {
    configurations,
    getConfigurations,
    loading: providersLoading,
  } = useProviders();

  const {
    models,
    loading: modelsLoading,
    error: modelsError,
    getModels,
    clearModels,
  } = useModels();

  const {
    sendMessage,
    loading: chatLoading,
    error: chatError,
    clearError,
  } = useChat();

  const [selectedProviderId, setSelectedProviderId] = useState<number | null>(
    null,
  );
  const [selectedModel, setSelectedModel] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    getConfigurations();
  }, [getConfigurations]);

  useEffect(() => {
    if (!configurations.length) {
      setSelectedProviderId(null);
      setSelectedModel("");
      clearModels();
      return;
    }

    const providerExists = configurations.some(
      (item) => item.provider_id === selectedProviderId,
    );

    if (!providerExists) {
      setSelectedProviderId(configurations[0].provider_id);
    }
  }, [configurations, selectedProviderId, clearModels]);

  useEffect(() => {
    if (selectedProviderId === null) return;

    setSelectedModel("");
    clearModels();
    getModels(selectedProviderId);
  }, [selectedProviderId, getModels, clearModels]);

  useEffect(() => {
    if (models.length > 0) {
      setSelectedModel(models[0].name);
    }
  }, [models]);

  const provider = configurations.find(
    (item) => item.provider_id === selectedProviderId,
  );

  const handleSend = async (content = input) => {
    const trimmed = content.trim();

    if (
      !trimmed ||
      chatLoading ||
      selectedProviderId === null ||
      !selectedModel
    ) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        role: "user",
        content: trimmed,
      },
    ]);

    setInput("");
    clearError();

    try {
      const response = await sendMessage({
        provider_id: selectedProviderId,
        model: selectedModel,
        message: trimmed,
      }).unwrap();

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: response.response,
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "The request failed. Please try again.",
        },
      ]);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setInput("");
    clearError();
  };

  const isReady =
    !providersLoading && !modelsLoading && !!provider && !!selectedModel;

  return {
    configurations,
    providersLoading,
    models,
    modelsLoading,
    modelsError,
    chatLoading,
    chatError,
    selectedProviderId,
    setSelectedProviderId,
    selectedModel,
    setSelectedModel,
    messages,
    input,
    setInput,
    handleSend,
    handleNewChat,
    isReady,
  };
}
