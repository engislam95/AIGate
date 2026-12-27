import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bot,
  Cloud,
  Server,
  Settings2,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useProviders } from "../../app/hooks/useProviders";

export default function ProvidersPage() {
  const {
    providers,
    configurations,
    loading,
    error,
    getProviders,
    getConfigurations,
    removeConfiguration,
  } = useProviders();

  const [providerToRemove, setProviderToRemove] = useState<number | null>(null);
  const [removing, setRemoving] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);

  useEffect(() => {
    getProviders();
    getConfigurations();
  }, [getProviders, getConfigurations]);

  const handleRemove = async () => {
    if (providerToRemove === null) return;

    setRemoving(true);
    setRemoveError(null);

    try {
      await removeConfiguration(providerToRemove).unwrap();
      setProviderToRemove(null);
    } catch (error) {
      setRemoveError(
        error instanceof Error
          ? error.message
          : "Failed to disconnect provider.",
      );
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            AI Providers
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your AI provider connections and credentials.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
          <Server size={16} className="text-slate-400" />
          {providers.length} available providers
        </div>
      </section>

      <section className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <Cloud size={20} className="mt-0.5 shrink-0 text-blue-600" />

        <div>
          <h2 className="text-sm font-semibold text-blue-900">
            Your providers, your credentials
          </h2>
          <p className="mt-1 text-sm leading-6 text-blue-800">
            Connect your own AI provider accounts. Your credentials are
            associated with your account and used when you send requests through
            AIGate.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Available Providers
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose a provider to configure your connection.
          </p>
        </div>

        {(error || removeError) && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {removeError || error}
          </p>
        )}

        {loading && providers.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            Loading providers...
          </p>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {providers.map((provider) => {
              const configuration = configurations.find(
                (item) => item.provider_id === provider.id,
              );

              const isConnected = configuration?.is_active ?? false;

              return (
                <article
                  key={provider.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-xl font-bold text-slate-700">
                        {provider.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {provider.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {provider.slug}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        !provider.is_active
                          ? "bg-red-50 text-red-700"
                          : isConnected
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {!provider.is_active
                        ? "Unavailable"
                        : isConnected
                          ? "Connected"
                          : "Available"}
                    </span>
                  </div>

                  <div className="mt-5 rounded-lg bg-slate-50 p-3">
                    <p className="text-xs font-medium text-slate-500">
                      Base URL
                    </p>
                    <p className="mt-1 break-all font-mono text-xs text-slate-700">
                      {provider.base_url}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs text-slate-400">
                      Provider configuration
                    </span>

                    <div className="flex items-center gap-2">
                      {isConnected && (
                        <button
                          type="button"
                          onClick={() => setProviderToRemove(provider.id)}
                          className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                          Disconnect
                        </button>
                      )}
                      <Link
                        to={`/providers/${provider.id}`}
                        aria-disabled={!provider.is_active}
                        onClick={(event) => {
                          if (!provider.is_active) {
                            event.preventDefault();
                          }
                        }}
                        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition ${
                          provider.is_active
                            ? "bg-indigo-600 hover:bg-indigo-700"
                            : "cursor-not-allowed bg-slate-400"
                        }`}
                      >
                        <Settings2 size={15} />
                        {isConnected ? "Manage" : "Configure"}
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!loading && !error && providers.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <Bot className="mx-auto text-slate-400" size={28} />
            <p className="mt-3 font-medium text-slate-700">
              No providers available
            </p>
          </div>
        )}
      </section>

      {providerToRemove !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-900">
              Disconnect provider?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This will remove your saved provider configuration and encrypted
              API key. You can configure this provider again later.
            </p>

            {removeError && (
              <p className="mt-3 text-sm text-red-600">{removeError}</p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={removing}
                onClick={() => {
                  setProviderToRemove(null);
                  setRemoveError(null);
                }}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={removing}
                onClick={handleRemove}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {removing ? "Disconnecting..." : "Disconnect"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
