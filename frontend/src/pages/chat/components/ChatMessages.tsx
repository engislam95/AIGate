import { Bot } from "lucide-react";

import type { Message } from "../hooks/useChatPage";
import ChatMessage from "./ChatMessage";

interface ChatMessagesProps {
  messages: Message[];
  chatLoading: boolean;
}

export default function ChatMessages({
  messages,
  chatLoading,
}: ChatMessagesProps) {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-5 py-8">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {chatLoading && (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Bot size={17} />
          </div>

          <div className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-400">
            Generating response...
          </div>
        </div>
      )}
    </div>
  );
}
