import { LoaderCircle } from "lucide-react";

export default function AuthLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-3">
        <LoaderCircle size={32} className="animate-spin text-indigo-600" />

        <p className="text-sm font-medium text-slate-500">
          Checking authentication...
        </p>
      </div>
    </div>
  );
}
