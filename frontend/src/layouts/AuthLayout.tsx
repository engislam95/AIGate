import { Outlet } from "react-router-dom";
import { ShieldCheck, Zap, Bot, Activity } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Branding panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
            <Zap size={22} />
          </div>
          <span className="text-xl font-bold tracking-tight">AIGate</span>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs text-indigo-300">
            <Activity size={14} />
            One gateway. Multiple AI providers.
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Your AI providers,
            <span className="text-indigo-400"> under one roof.</span>
          </h1>

          <p className="mt-6 text-base leading-7 text-slate-400">
            Connect your AI providers, manage your credentials, and access AI
            models through one unified gateway.
          </p>

          <div className="mt-10 space-y-5">
            {[
              {
                icon: Bot,
                title: "Unified AI access",
                description: "Use multiple providers through one interface.",
              },
              {
                icon: ShieldCheck,
                title: "Your credentials",
                description: "Manage your own provider configurations.",
              },
              {
                icon: Zap,
                title: "Developer focused",
                description: "A simple gateway designed for your AI workflows.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-indigo-400">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-500">
          © 2026 AIGate. Built for developers.
        </p>
      </section>

      {/* Authentication content */}
      <section className="flex min-h-screen flex-col">
        <div className="flex items-center gap-2 p-6 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Zap size={19} />
          </div>
          <span className="text-lg font-bold text-slate-900">AIGate</span>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </section>
    </div>
  );
}
