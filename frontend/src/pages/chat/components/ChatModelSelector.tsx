import { ChevronDown, Zap } from "lucide-react";

interface ChatModelSelectorProps {
  models: {
    name: string;
    provider: string;
  }[];
  selectedModel: string;
  modelsLoading: boolean;
  onModelChange: (model: string) => void;
}

export default function ChatModelSelector({
  models,
  selectedModel,
  modelsLoading,
  onModelChange,
}: ChatModelSelectorProps) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-2.5">
      <Zap size={14} className="text-indigo-500" />

      <span className="text-xs text-slate-500">Model:</span>

      <div className="relative">
        <select
          value={selectedModel}
          onChange={(event) => onModelChange(event.target.value)}
          disabled={!models.length || modelsLoading}
          className="min-w-48 appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-slate-700 shadow-sm outline-none transition hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
        >
          {models.length ? (
            models.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))
          ) : (
            <option value="">
              {modelsLoading ? "Loading models..." : "No models available"}
            </option>
          )}
        </select>

        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>

      <span className="ml-auto rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700">
        Connected
      </span>
    </div>
  );
}
