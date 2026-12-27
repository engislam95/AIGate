import { ChevronDown, MessageSquare, Plus } from "lucide-react";

interface ChatHeaderProps {
  configurations: {
    id: number;
    provider_id: number;
    provider_name: string;
  }[];
  selectedProviderId: number | null;
  providersLoading: boolean;
  onProviderChange: (providerId: number | null) => void;
  onNewChat: () => void;
}

export default function ChatHeader({
  configurations,
  selectedProviderId,
  providersLoading,
  onProviderChange,
  onNewChat,
}: ChatHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <MessageSquare size={20} />
        </div>

        <div>
          <h1 className="font-semibold text-slate-900">AI Playground</h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Test your configured AI providers.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <select
            value={selectedProviderId ?? ""}
            onChange={(event) =>
              onProviderChange(
                event.target.value ? Number(event.target.value) : null,
              )
            }
            disabled={!configurations.length || providersLoading}
            className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
          >
            {!configurations.length ? (
              <option value="">No configured providers</option>
            ) : (
              configurations.map((item) => (
                <option key={item.id} value={item.provider_id}>
                  {item.provider_name}
                </option>
              ))
            )}
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>

        <button
          type="button"
          onClick={onNewChat}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <Plus size={16} />
          New chat
        </button>
      </div>
    </div>
  );
}
