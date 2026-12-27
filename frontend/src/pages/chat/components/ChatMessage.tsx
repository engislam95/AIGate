import { Bot, User } from "lucide-react";

import type { Message } from "../hooks/useChatPage";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          isUser
            ? "bg-slate-100 text-slate-600"
            : "bg-indigo-50 text-indigo-600"
        }`}
      >
        {isUser ? <User size={17} /> : <Bot size={17} />}
      </div>

      <div
        className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-6 ${
          isUser
            ? "bg-indigo-600 text-white"
            : "border border-slate-200 bg-white text-slate-700"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
