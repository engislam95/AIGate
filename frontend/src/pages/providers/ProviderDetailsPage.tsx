import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  Save,
  ShieldCheck,
  CircleAlert,
} from "lucide-react";

import { useProviders } from "../../app/hooks/useProviders";

export default function ProviderDetailsPage() {
  const { providerId } = useParams<{ providerId: string }>();
  const navigate = useNavigate();

  const {
    providers,
    configurations,
    loading,
    error,
    getProviders,
    getConfigurations,
    configureProvider,
  } = useProviders();

  const [apiKey, setApiKey] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    getProviders();
    getConfigurations();
  }, [getProviders, getConfigurations]);

  const provider = providers.find((item) => item.id === Number(providerId));

  const configuration = configurations.find(
    (item) => item.provider_id === Number(providerId),
  );

  const isConnected = configuration?.is_active ?? false;

  useEffect(() => {
    if (provider) {
      setBaseUrl(configuration?.base_url || provider.base_url);
    }
  }, [provider, configuration]);

  const handleSave = async () => {
    if (!provider) return;

    if (isConnected) {
      setSaveError(
        "This provider is already configured. Updating existing configurations is not supported yet.",
      );
      return;
    }

    setSaving(true);
    setSaveError(null);

    try {
      await configureProvider({
        provider_id: provider.id,
        api_key: apiKey.trim() || undefined,
        base_url: baseUrl.trim() || undefined,
      }).unwrap();

      navigate("/providers");
    } catch (err) {
      setSaveError(
        typeof err === "string"
          ? err
          : "Failed to save provider configuration.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading && providers.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-slate-500">
        Loading provider...
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <CircleAlert className="mx-auto text-amber-500" size={28} />
        <h2 className="mt-3 font-semibold text-slate-900">
          Provider not found
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {error || "The requested provider is not available."}
        </p>
        <Link
          to="/providers"
          className="mt-4 inline-flex text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          Back to providers
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Link
        to="/providers"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to providers
      </Link>

      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl font-bold text-indigo-700">
            {provider.name.charAt(0)}
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isConnected
                ? `Manage ${provider.name}`
                : `Configure ${provider.name}`}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {isConnected
                ? `Your ${provider.name} connection is active.`
                : `Configure your connection to ${provider.name}.`}
            </p>
          </div>
        </div>
      </section>

      {isConnected && (
        <div className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <ShieldCheck size={20} className="shrink-0 text-emerald-600" />
          <div>
            <p className="text-sm font-semibold text-emerald-900">
              Provider connected
            </p>
            <p className="mt-1 text-sm text-emerald-800">
              This provider is already configured for your account. Your stored
              API key is not displayed.
            </p>
          </div>
        </div>
      )}

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5">
          <h2 className="font-semibold text-slate-900">Connection settings</h2>
          <p className="mt-1 text-sm text-slate-500">
            {isConnected
              ? "Review your existing connection settings."
              : "Enter the details required to connect this provider."}
          </p>
        </div>

        <div className="space-y-6 p-6">
          <div>
            <label
              htmlFor="baseUrl"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Base URL
            </label>

            <div className="relative">
              <Link2
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                id="baseUrl"
                type="url"
                value={baseUrl}
                onChange={(event) => setBaseUrl(event.target.value)}
                readOnly={isConnected}
                placeholder="https://api.example.com/v1"
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 read-only:bg-slate-50"
              />
            </div>
          </div>

          {!isConnected && (
            <div>
              <label
                htmlFor="apiKey"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                API Key
                <span className="ml-1 font-normal text-slate-400">
                  (optional)
                </span>
              </label>

              <div className="relative">
                <KeyRound
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="apiKey"
                  type={showApiKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(event) => setApiKey(event.target.value)}
                  placeholder="Enter your API key if required"
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label={showApiKey ? "Hide API key" : "Show API key"}
                >
                  {showApiKey ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Leave empty if your provider does not require an API key.
              </p>
            </div>
          )}

          {saveError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {saveError}
            </p>
          )}
        </div>

        {!isConnected && (
          <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={15} className="text-emerald-600" />
              Credentials are protected by AIGate.
            </p>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !provider.is_active}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save configuration"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
