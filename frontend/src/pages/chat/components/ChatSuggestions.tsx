import { Sparkles } from "lucide-react";

interface ChatSuggestionsProps {
  onSelect: (suggestion: string) => void;
  disabled: boolean;
}

const suggestions = [
  "Explain how an API gateway works.",
  "What is the difference between REST and GraphQL?",
  "Help me write a Python function.",
];

export default function ChatSuggestions({
  onSelect,
  disabled,
}: ChatSuggestionsProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <Sparkles size={26} />
      </div>

      <h2 className="mt-5 text-lg font-semibold text-slate-900">
        What would you like to explore?
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        Choose a configured provider and model, then start a conversation.
      </p>

      <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onSelect(suggestion)}
            disabled={disabled}
            className="rounded-xl border border-slate-200 p-4 text-left text-sm text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
