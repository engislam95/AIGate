import { useEffect } from "react";

import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  Circle,
  Cloud,
  MessageSquare,
  Plus,
  Server,
  Zap,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useProviders } from "../../app/hooks/useProviders";

const overviewCards = [
  {
    title: "Configured Providers",
    description: "AI providers connected to your account",
    icon: Bot,
    iconStyle: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Available Providers",
    description: "Providers supported by AIGate",
    icon: Cloud,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "Gateway Status",
    value: "Ready",
    description: "Your gateway is ready to use",
    icon: Activity,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
];

const gettingStarted = [
  {
    title: "Configure your first AI provider",
    description: "Add your provider credentials and connect your account.",
    icon: Bot,
    path: "/providers",
  },
  {
    title: "Start a conversation",
    description: "Use the Playground to send your first AI request.",
    icon: MessageSquare,
    path: "/chat",
  },
];

export default function DashboardPage() {
  const {
    providers,
    configurations,
    loading,
    error,
    getProviders,
    getConfigurations,
  } = useProviders();

  useEffect(() => {
    getProviders();
    getConfigurations();
  }, [getProviders, getConfigurations]);

  const connectedProviders = configurations.filter(
    (configuration) => configuration.is_active,
  );

  const configuredCount = connectedProviders.length;
  const availableCount = providers.filter(
    (provider) => provider.is_active,
  ).length;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome to AIGate
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your AI providers and access them through one unified
            gateway.
          </p>
        </div>

        <Link
          to="/providers"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={17} />
          Add Provider
        </Link>
      </section>

      {/* Overview */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">Overview</h2>
          <p className="mt-1 text-sm text-slate-500">
            Your gateway at a glance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {overviewCards.map((card) => {
            const Icon = card.icon;

            const value =
              card.title === "Configured Providers"
                ? loading
                  ? "..."
                  : String(configuredCount)
                : card.title === "Available Providers"
                  ? loading
                    ? "..."
                    : String(availableCount)
                  : card.value;

            return (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>
                    <p className="mt-3 text-2xl font-bold text-slate-900">
                      {value}
                    </p>
                  </div>

                  <div className={`rounded-lg p-3 ${card.iconStyle}`}>
                    <Icon size={21} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Providers */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              AI Providers
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your configured AI provider connections.
            </p>
          </div>

          <Link
            to="/providers"
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {connectedProviders.map((configuration) => (
            <div
              key={configuration.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {configuration.provider_name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {configuration.provider_slug}
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
                  Connected
                </span>
              </div>

              <p className="mt-5 truncate text-sm text-slate-500">
                {configuration.base_url}
              </p>

              <Link
                to={`/providers/${configuration.provider_id}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Manage provider <ArrowRight size={15} />
              </Link>
            </div>
          ))}

          {!loading && connectedProviders.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <p className="font-medium text-slate-700">
                No connected providers yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Configure an AI provider to get started.
              </p>
              <Link
                to="/providers"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
              >
                Configure provider <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Getting Started */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
            <Zap size={19} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Getting Started</h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow these steps to start using AIGate.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {gettingStarted.map((step, index) => {
            const Icon = step.icon;
            const completed = index === 0 && configuredCount > 0;

            return (
              <Link
                key={step.title}
                to={step.path}
                className="group flex gap-4 rounded-lg border border-slate-100 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/40"
              >
                <div className="mt-0.5 text-slate-400">
                  {completed ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Icon size={17} className="text-indigo-600" />
                    <h3 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-700">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm text-slate-500">
                    {step.description}
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Gateway Information */}
      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
        <Server size={18} className="text-slate-400" />
        <p className="text-xs text-slate-500">
          AIGate provides a unified interface for communicating with your
          configured AI providers.
        </p>
      </div>
    </div>
  );
}
