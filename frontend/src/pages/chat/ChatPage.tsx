import { Bot } from "lucide-react";

import { useChatPage } from "./hooks/useChatPage";

import ChatHeader from "./components/ChatHeader";
import ChatModelSelector from "./components/ChatModelSelector";
import ChatMessages from "./components/ChatMessages";
import ChatSuggestions from "./components/ChatSuggestions";
import ChatInput from "./components/ChatInput";

export default function ChatPage() {
  const {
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
  } = useChatPage();

  return (
    <div className="mx-auto flex h-full min-h-[600px] max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <ChatHeader
        configurations={configurations}
        selectedProviderId={selectedProviderId}
        providersLoading={providersLoading}
        onProviderChange={setSelectedProviderId}
        onNewChat={handleNewChat}
      />

      <ChatModelSelector
        models={models}
        selectedModel={selectedModel}
        modelsLoading={modelsLoading}
        onModelChange={setSelectedModel}
      />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {!configurations.length && !providersLoading ? (
          <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
            <Bot size={32} className="text-slate-400" />

            <h2 className="mt-4 font-semibold text-slate-900">
              No configured providers
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Configure an AI provider before starting a conversation.
            </p>
          </div>
        ) : messages.length === 0 ? (
          <ChatSuggestions
            onSelect={handleSend}
            disabled={!isReady || chatLoading}
          />
        ) : (
          <ChatMessages messages={messages} chatLoading={chatLoading} />
        )}
      </div>

      {(chatError || modelsError) && (
        <div className="border-t border-red-100 bg-red-50 px-5 py-2 text-sm text-red-600">
          {chatError || modelsError}
        </div>
      )}

      <ChatInput
        input={input}
        loading={chatLoading}
        isReady={isReady}
        onInputChange={setInput}
        onSubmit={() => handleSend()}
      />
    </div>
  );
}
